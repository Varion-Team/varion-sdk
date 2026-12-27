using Transpose;

// In a dynamic call Transpose escapes JS keywords (e.g. .@catch becomes
// .$catch). Expose the native Promise operations without rewriting user code.
namespace Varion
{
    [External]
    public static class JsPromise
    {
        [Template("({0}).catch({1})")]
        public static extern dynamic Catch(object promise, System.Action<dynamic> reject);

        [Template("({0}).finally({1})")]
        public static extern dynamic Finally(object promise, System.Action cleanup);
    }
}

public static partial class Program
{
    [Template("globalThis.varion")]
    private static extern dynamic GetRuntimeApi();

    // Shared by dynamic scripts and generated onRpc/offRpc bindings in this resource.
#if UI
    public static dynamic RuntimeApi;
#else
    // the first static field: the fields of the reader's own files may already use the classes of VARION
    public static dynamic RuntimeApi = WithRpc(GetRuntimeApi());
#endif

    // Each resource owns its delegate table. The engine's shared API is never patched.
    // The cs* helpers are used by the generated bindings.
    [Template(@"(api => {
        if (!api) return api;
        const jsError = e => {
            if (e instanceof Error) return e;
            // the error that C# caught: its trace leads to the script, a new one only to this line
            if (e?.errorStack instanceof Error) return e.errorStack;
            const error = new Error(e?.message ?? String(e));
            const code = e?.code ?? e?.errorStack?.code;
            if (code !== undefined) error.code = code;
            return error;
        };
        const settle = result => {
            if (typeof Transpose === 'undefined' || !Transpose.is(result, System.Threading.Tasks.Task))
                return result;
            return Transpose.toPromise(result).catch(e => { throw jsError(e); });
        };
        const cached = wrap => {
            const known = new WeakMap();
            return (callback, extra) => {
                if (typeof callback !== 'function') return callback;
                let fn = known.get(callback);
                if (!fn) known.set(callback, fn = wrap(callback, extra));
                return fn;
            };
        };
        const event = cached(callback => function (...args) {
            return settle(Reflect.apply(callback, this, args));
        });
        const rpc = cached(callback => function (...args) {
            try { return settle(Reflect.apply(callback, this, args)); }
            catch (e) { throw jsError(e); }
        });
        const rest = cached((callback, start) => function (...args) {
            return Reflect.apply(callback, this, [...args.slice(0, start), args.slice(start)]);
        });
        const plain = value => {
            if (value?.$boxed) return value.v;
            return Array.isArray(value) && value.some(x => x?.$boxed) ? value.map(plain) : value;
        };
        const members = {
            csHandler: { value: event },
            csRest: { value: rest },
            csPlain: { value: plain },
            // The last argument is the params array: the values of the call, or the one
            // dynamic value as it is. Only an object[] is a list of separate values.
            csSend: { value: (target, name) => (...given) => {
                const last = given.pop();
                const list = Array.isArray(last) && last.$type?.$elementType === System.Object;
                return target[name](...given.map(plain), ...(list ? last : [last]).map(plain));
            } }
        };
        for (const name of ['on', 'once', 'off', 'onRpc', 'offRpc', 'onClient', 'onceClient', 'offClient',
            'onServer', 'onceServer', 'offServer', 'onServerUnreliable', 'onceServerUnreliable',
            'offServerUnreliable', 'onWebView', 'onceWebView', 'offWebView']) {
            const wrap = name.endsWith('Rpc') ? rpc : event;
            if (typeof api[name] === 'function')
                members[name] = { value: (...args) => api[name](...args.map(x => wrap(x))) };
        }
        return Object.create(api, members);
    })({0})")]
    private static extern dynamic WithRpc(object api);

    [Template("new WeakMap()")]
    private static extern dynamic DelegateMap();

    private static readonly dynamic PackedHandlers = DelegateMap();

    // Preserve identity when the same delegate is passed to on and off.
    private static dynamic WithArgs(System.Delegate handler)
    {
        if (!PackedHandlers.has(handler)) PackedHandlers.set(handler, Pack(handler));
        return PackedHandlers.get(handler);
    }

    [Template("((...args) => {0}(args))")]
    private static extern dynamic Pack(System.Delegate handler);

    [Template("({0}?.code ?? {0}?.errorStack?.code)")]
    private static extern dynamic ErrorCode(System.Exception error);

    // ExpandParams emits separate JS arguments. Read those arguments directly:
    // Transpose otherwise treats one dynamic value as the params array itself.
    [Template("Array.prototype.slice.call(arguments, {0})")]
    private static extern object[] Rest(int start);

    [Template("Reflect.construct({0}, {1})")]
    private static extern dynamic Construct(object ctor, object[] args);

    [ExpandParams]
    private static dynamic New(dynamic ctor, params object[] args) => Construct((object)ctor, Rest(1));

    [Template("Reflect.apply({0}[{1}], {0}, {3}.concat({2}))")]
    private static extern dynamic Invoke(object target, string name, object rest, object[] args);

    [ExpandParams]
    private static dynamic Apply(dynamic target, string name, dynamic rest, params object[] args) =>
        Invoke((object)target, name, (object)rest, Rest(3));

    [Template("({0} instanceof {1})")]
    private static extern bool IsInstance(object value, object ctor);

    [Template("JSON.parse({0})")]
    private static extern dynamic ParseJson(string json);

    [Template("JSON.stringify({0})")]
    private static extern string Stringify(object value);

    [Template("Transpose.toPromise({0})")]
    private static extern dynamic AsPromise(object task);

    [Template("({0} === undefined)")]
    private static extern bool IsUndefined(object value);

    [Template("typeof {0}")]
    private static extern string TypeOf(object value);

#if SERVER
    [Template("module.exports")]
    private static extern dynamic Exports();
#endif
#if UI
    [Template("globalThis.document")]
    private static extern dynamic Document();

    [Template("(globalThis.varion ??= { emit: (...args) => console.info('[page ->]', ...args) })")]
    private static extern dynamic PageBridge();
#endif

    // Nobody waits for an async Start. As a promise it still reports its error.
    public static void Main()
    {
#if UI
        AsPromise(Start(Document(), PageBridge()));
#elif CLIENT
        AsPromise(Start(RuntimeApi, RuntimeApi.natives));
#else
        AsPromise(Start(RuntimeApi));
#endif
    }
}
