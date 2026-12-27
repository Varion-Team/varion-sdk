// Varion client API. Generated declarations. Local edits will be overwritten.

/** Anything with numeric x, y, z: a Vector3 or a plain object. */
export interface Vector3Like { x: number; y: number; z: number; }
/** Anything with numeric x, y: a Vector2 or a plain object. */
export interface Vector2Like { x: number; y: number; }
/** A view of the native entity catalog. GTA-specific operations use scriptID through the native API. */
export interface NativeEntity {
    readonly isNative: true;
    readonly id: number; readonly remoteId: number; readonly type: number;
    readonly netId: number; readonly model: number; readonly scriptID: number;
    readonly valid: boolean; readonly isStreamedIn: boolean; readonly isSpawned: boolean;
    readonly dimension: number; readonly pos: Vector3Like; readonly rot: Vector3Like;
    getMeta(key: string): unknown; setMeta(key: string, value: unknown): void;
    setMeta(values: Record<string, unknown>): void; deleteMeta(key: string): void;
    hasMeta(key: string): boolean; getMetaKeys(): string[];
    getSyncedMeta(key: string): unknown; getStreamSyncedMeta(key: string): unknown;
    hasSyncedMeta(key: string): boolean; hasStreamSyncedMeta(key: string): boolean;
    getSyncedMetaKeys(): string[]; getStreamSyncedMetaKeys(): string[];
}
/** A network vehicle of GTA (createNativeVehicle on the server). Its members are those of Vehicle, read from its copy in this game: 0, false or empty while there is none. The client does not know its owner, and alpha, collision, frozen, isDead, nativeModel and visible do not read the game for it, so they are left out. isDestroyed tells a wreck. */
export interface NativeVehicle extends Omit<Vehicle, "isNative" | "type"
    | "netOwner" | "alpha" | "collision" | "frozen" | "isDead" | "nativeModel" | "visible"> {
    readonly isNative: true; readonly type: 1;
    /** The network id of its GTA object. */
    readonly netId: number;
}
/** A network NPC of GTA (createNativePed on the server). Its members are those of Ped, read from its copy in this game: 0, false or empty while there is none. Left out are the same ones as of NativeVehicle, and speed, getSpeedAsync and isDeadAsync: ask GTA for these with the natives and scriptID. */
export interface NativePed extends Omit<Ped, "isNative" | "type"
    | "netOwner" | "alpha" | "collision" | "frozen" | "isDead" | "nativeModel" | "visible"
    | "speed" | "getSpeedAsync" | "isDeadAsync"> {
    readonly isNative: true; readonly type: 2;
    /** The network id of its GTA object. */
    readonly netId: number;
}
type MValueFields<T, K extends string, Value> = keyof T extends "t" | K ? Value : T;
type MValueResult<T> =
    T extends { t: "nil" } ? MValueFields<T, never, null> :
    T extends { t: "bool"; v: boolean } ? MValueFields<T, "v", boolean> :
    T extends { t: "int" | "uint" | "double"; v: number } ? MValueFields<T, "v", number> :
    T extends { t: "string"; v: string } ? MValueFields<T, "v", string> :
    T extends { t: "bytes"; v: string } ? MValueFields<T, "v", ArrayBuffer> :
    T extends { t: "vector3"; x: number; y: number; z: number } ? MValueFields<T, "x" | "y" | "z", Vector3> :
    T extends { t: "rgba"; r: number; g: number; b: number; a: number } ? MValueFields<T, "r" | "g" | "b" | "a", RGBA> :
    any;
/** What on/once/onServer and WebView#on/once return: destroy() removes the handler. */
export interface VarionEventHandle { destroy(): void; }
/** RmlUi supplies different parameters for each event. Modifier flags use 0 or 1. */
export interface RmlEventParameters {
    mouse_x?: number; mouse_y?: number; button?: number;
    wheel_delta_x?: number; wheel_delta_y?: number; autoscroll?: boolean;
    key_identifier?: number; text?: string; focus_visible?: boolean;
    ctrl_key?: 0 | 1; shift_key?: 0 | 1; alt_key?: 0 | 1; meta_key?: 0 | 1;
    caps_lock_key?: 0 | 1; num_lock_key?: 0 | 1; scroll_lock_key?: 0 | 1;
    [parameter: string]: any;
}
export type RmlEventHandler = (element: RmlElement, args: RmlEventParameters) => void;
type ListenerFor<Events, E> = E extends keyof Events ? Events[E] : (...args: any[]) => void;
export interface AudioEventHandlers {
    inited: () => void; streamStarted: () => void; streamPaused: () => void;
    streamEnded: () => void; streamReset: () => void; streamSeek: (seconds: number) => void;
    error: (code: number, message: string) => void; volumeChange: (volume: number) => void;
}
export interface WebSocketEventHandlers {
    open: () => void; message: (message: string) => void;
    error: (message: string) => void; close: (code: number, reason: string) => void;
}
/** Position and size of a page in the world. */
export interface WebViewWorld {
    /** Centre of the rectangle. */
    pos: Vector3Like;
    /** Rotation in radians, using the same axes as an entity. */
    rot: Vector3Like;
    /** Width in metres. */
    width: number;
    /** Height in metres. */
    height: number;
    /** Maximum distance from the local player in metres. Defaults to 150. */
    distance: number;
}
/** What takeScreenshotGameOnly keeps of the frame. */
export interface FrameCapture {
    /** The part to keep, in shares of the frame's width and height from its top left corner. Defaults to the whole frame. */
    area?: { x: number; y: number; width: number; height: number };
    /** Picture size in pixels, 1 to 4096 a side. Defaults to the pixels the area has on the player's screen; a larger picture is enlarged and shows no more detail. */
    size?: { width: number; height: number };
}
/** WebView.create options. World and headless views share a limit of 16. */
export interface WebViewOptions {
    /** Absolute HTTP(S) URL on the server HTTP or asset host, or http://resource/<path> for this resource. */
    url: string;
    /** Marks a screen view as an overlay. Defaults to false. */
    overlay?: boolean;
    /** Alias for overlay. Either flag enables it when true. */
    isOverlay?: boolean;
    /** Screen position in pixels. */
    pos?: Vector2Like;
    /** Page size in pixels. Defaults to full screen, 1280 × 720 for headless, or 1280 wide at the world aspect ratio. */
    size?: Vector2Like;
    /** Screen views start visible and unfocused. A hidden view still loads the page. */
    visible?: boolean;
    /** Extra HTTP request headers. */
    headers?: { [name: string]: string };
    /** Places a one-sided rectangle in the world. Defaults to 1.6 × 0.9 m at the origin. Objects can obscure it. */
    world?: Partial<WebViewWorld>;
    /** Idle frame rate for a world view, from 1 to 59 FPS. Omit to keep the normal rate. */
    worldIdleFrameRate?: number;
    /** Loaded model name or hash. Replaces its embedded targetTexture on every instance. */
    drawable?: number | string;
    /** Texture name required with drawable or textureDict. */
    targetTexture?: string;
    /** Creates a texture without input. Draw it using view.textureDict and view.textureName. */
    headless?: boolean;
    /** Replaces targetTexture wherever the game uses this loaded texture dictionary. */
    textureDict?: string;
    /** Enables left clicks within 10 m of the front of a world view. Uses the cursor or the screen centre. */
    interactive?: boolean;
    [option: string]: any;
}
/** Handler of event E: typed for the documented events and the keys of ICustomEmitEvent, any arguments for the rest. */
export type VarionEventHandler<E extends string> =
    E extends keyof VarionEvents ? VarionEvents[E] :
    E extends "stream:changed" ? VarionEvents["streamChanged"] :
    E extends keyof ICustomEmitEvent ? ICustomEmitEvent[E] : (...args: any[]) => void;
export interface DiscordUser { id: string; name: string; discriminator: string; avatar: string; }
export interface DiscordActivityOptions {
    details?: string; name?: string; state?: string;
    largeImageKey?: string; largeImage?: string; smallImageKey?: string; smallImage?: string;
    partyId?: string; partyID?: string; partySize?: number; partyCurrent?: number; partyMax?: number;
    startTimestamp?: number; endTimestamp?: number; instance?: boolean | string;
    buttons?: Array<{ label: string; url: string }>; updatedUtcMs?: number;
}
/** XInput state at the time of the connection change. id is the slot, not the list index. */
export interface GamepadState<Connected extends boolean = boolean> {
    id: number; connected: Connected;
    axisLeftX: number; axisLeftY: number; axisRightX: number; axisRightY: number;
    leftTrigger: number; rightTrigger: number;
    buttons: Record<number, boolean>;
}
type NativeHash = string | number | bigint;
declare global { interface VarionNativeResults<H extends string | number | bigint> {} }
type NativeResult<H extends NativeHash, Kind extends string> =
    VarionNativeResults<H> extends Record<Kind, infer R> ? R : any;
type NativeSyncResult<H extends NativeHash, Kind extends string, Placeholder> =
    NativeResult<H, Kind> | Placeholder;
/** The client adds the client: prefix before sending a stream metadata update. */
type ClientStreamKey<K extends string> = K extends `client:${string}` ? K :
    `client:${K}` extends keyof ICustomPlayerStreamSyncedMeta ? `client:${K}` : K;
/**
 * Declare project keys in a global .d.ts, e.g. interface ICustomPlayerMeta { job: string }.
 * For stricter metadata reads, add [key: string]: unknown to that interface.
 * Undeclared dynamic keys otherwise keep their original fallback type.
 */
declare global {
    interface ICustomGlobalMeta {}
    interface ICustomGlobalSyncedMeta {}
    interface ICustomBaseObjectMeta {}
    interface ICustomBaseObjectSyncedMeta {}
    interface ICustomEntitySyncedMeta {}
    interface ICustomEntityStreamSyncedMeta {}
    interface ICustomPlayerSyncedMeta {}
    interface ICustomPlayerStreamSyncedMeta {}
    interface ICustomPlayerLocalMeta {}
    interface ICustomVehicleSyncedMeta {}
    interface ICustomVehicleStreamSyncedMeta {}
    interface ICustomVirtualEntityStreamSyncedMeta {}
    interface ICustomPedSyncedMeta {}
    interface ICustomPedStreamSyncedMeta {}
    interface ICustomCheckpointStreamSyncedMeta {}
    interface ICustomServerClientEvent {}
    interface ICustomClientServerEvent {}
    interface ICustomServerClientRpc {}
    interface ICustomClientServerRpc {}
    interface ICustomBlipMeta {}
    interface ICustomColshapeMeta {}
    interface ICustomCheckpointMeta {}
    interface ICustomEntityMeta {}
    interface ICustomPlayerMeta {}
    interface ICustomVehicleMeta {}
    interface ICustomEmitEvent {}
    interface ICustomWebViewMeta {}
    interface ICustomAudioMeta {}
    interface ICustomLocalPlayerMeta {}
    interface ICustomPedMeta {}
}
/** The value of key K in metadata interface M: its declared type, else Fallback. */
export type CustomMetaValue<M, K extends string, Fallback = any> = K extends keyof M ? M[K] : Fallback;
/** A partial metadata snapshot or update, with types for the keys declared in M. */
export type CustomMetaValues<M, Fallback = any> = { [K in keyof M]?: M[K] } & { [key: string]: Fallback };
/** Parameters of a registered event or RPC. */
export type CustomEventArgs<M, K extends string, Fallback extends unknown[] = any[]> =
    [keyof M] extends [never] ? Fallback :
    K extends keyof M ? (M[K] extends (...args: infer A) => unknown ? A : Fallback) : Fallback;
/** Resolved result of a registered RPC. */
export type CustomRpcResult<M, K extends string, Fallback = any> =
    [keyof M] extends [never] ? Fallback :
    K extends keyof M ? (M[K] extends (...args: never[]) => infer R ? Awaited<R> : Fallback) : Fallback;
/** Another name of the event map: the parameters of the documented events (VarionEvents). */
export interface IClientEvent extends VarionEvents {}
/** Another name of a varion.Utils.Timer instance. */
export interface Timer extends UtilsTimer {}
/** Another name of a varion.Utils.Timeout instance. */
export interface Timeout extends UtilsTimeout {}
/** Another name of a varion.Utils.Interval instance. */
export interface Interval extends UtilsInterval {}
/** Another name of a varion.Utils.NextTick instance. */
export interface NextTick extends UtilsNextTick {}
/** Another name of a varion.Utils.EveryTick instance. */
export interface EveryTick extends UtilsEveryTick {}
/** Another name of a varion.Utils.ConsoleCommand instance. */
export interface ConsoleCommand extends UtilsConsoleCommand {}
/** Options of Utils.inspect (Node's util.inspect): the server applies them all, the client those its doc names. */
export interface IInspectOptions {
    getters?: "get" | "set" | boolean | undefined; showHidden?: boolean | undefined;
    depth?: number | null | undefined; colors?: boolean | undefined; customInspect?: boolean | undefined;
    maxArrayLength?: number | null | undefined; maxStringLength?: number | null | undefined;
    breakLength?: number | undefined; compact?: boolean | number | undefined;
    sorted?: boolean | ((a: string, b: string) => number) | undefined;
}
/** A weapon of the local player (Player.local.weapons). */
export interface IWeapon { hash: number; tintIndex: number; components: number[]; }
/** A microphone (Voice.getAvailableInputDevices). */
export interface IInputDevice { name: string; uuid: string | null; }
/** What an HttpClient request resolves to. */
export interface IHttpResponse { statusCode: number; headers: Record<string, string>; body: string; }
/** Options of new Utils.Marker; scale may also be one number, visible is Varion's. */
export interface IMarkerOptions {
    type?: number; dir?: Vector3Like; rot?: Vector3Like; scale?: Vector3Like | number;
    color?: { r: number; g: number; b: number; a?: number }; bobUpAndDown?: boolean; faceCamera?: boolean;
    p19?: number; rotate?: boolean; textureDict?: string; textureName?: string; drawOnEnts?: boolean;
    visible?: boolean;
}
/** Chrome DevTools’ .cpuprofile: save JSON.stringify(profile) as a .cpuprofile file and open it in DevTools or VS Code. */
export interface CpuProfile {
    /** The call tree; the first node is the root. */
    readonly nodes: readonly CpuProfileNode[];
    /** Microseconds, a steady clock. */
    readonly startTime: number;
    readonly endTime: number;
    /** The id of the node on top of the stack, per sample. */
    readonly samples: readonly number[];
    /** Microseconds since the sample before; the first since startTime. */
    readonly timeDeltas: readonly number[];
}
export interface CpuProfileNode {
    readonly id: number;
    /** Where the function is defined: lineNumber and columnNumber are 0-based, -1 for a native function, (root) and (program). */
    readonly callFrame: { readonly functionName: string; readonly scriptId: number; readonly url: string; readonly lineNumber: number; readonly columnNumber: number };
    /** Samples with this node on top of the stack. */
    readonly hitCount: number;
    /** Child node ids; absent for a leaf. */
    readonly children?: readonly number[];
    /** Always empty: the engine gives no per-line ticks. */
    readonly positionTicks: readonly { readonly line: number; readonly ticks: number }[];
}
/** A command of the F8 console: its name as typed, and what the console says of it while a player types. */
export interface ConsoleCommandOptions {
    name: string;
    /** Shown after the name while it is typed: "<model>", "[player]". */
    arguments?: string;
    description?: string;
    /** "everyone" (the default), or "developer": only for a player who has the developer's console. */
    access?: "everyone" | "developer";
}
export interface VarionTimer {
    readonly id: number;
    destroy(): void;
}
export type BaseObjectByID = PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity | VirtualEntityGroup | LocalVehicle | LocalPed | LocalObject | Blip | Checkpoint | RemoteCheckpoint | ColShape | Marker | TextLabel | null;
export type BaseObjectByRemoteID = PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity | VirtualEntityGroup | Blip | RemoteCheckpoint | ColShape | Marker | TextLabel | null;
/** A server checkpoint as seen by this client. Changes to its properties are local. */
export interface RemoteCheckpoint {
    readonly type: 8;
    readonly id: number;
    readonly remoteId: number;
    readonly remoteID: number;
    readonly isRemote: true;
    readonly scriptID: number;
    readonly valid: boolean;
    readonly isStreamedIn: boolean;
    pos: Vector3Like;
    nextPos: Vector3Like;
    iconColor: { r: number; g: number; b: number; a: number };
    dimension: number;
    checkpointType: number;
    radius: number;
    height: number;
    color: { r: number; g: number; b: number; a: number };
    readonly streamingDistance: number;
    visible: boolean;
    isPointIn(point: Vector3Like): boolean;
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number }): boolean;
    getMeta(key: string): unknown;
    hasMeta(key: string): boolean;
    getMetaDataKeys(): string[];
    setMeta(key: string, value: unknown): void;
    setMeta(values: Record<string, unknown>): void;
    deleteMeta(key: string): void;
    getSyncedMeta(key: string): unknown;
    hasSyncedMeta(key: string): boolean;
    getSyncedMetaKeys(): string[];
    getStreamSyncedMeta(key: string): unknown;
    hasStreamSyncedMeta(key: string): boolean;
    getStreamSyncedMetaKeys(): string[];
}
/** Options for `varion.raycast`. The timeout is limited to 1–5000 ms. */
export interface RaycastOptions { flags?: number; optionFlags?: number; ignoreEntity?: Entity | null; timeoutMs?: number; }
/** Hit details from `varion.raycast`. A miss returns `null`. */
export interface RaycastHit { pos: Vector3; normal: Vector3; entity: Entity | null; scriptID: number; }

export class AreaBlip {
    /** Creates an area blip of `width` × `height` metres around x, y, z, only for this client, in dimension 0; non-numeric values and negative sizes count as 0. GTA's blip appears asynchronously (`waitForSpawn()`). */
    constructor(x: number, y: number, z: number, width: number, height: number);
    /** The area blips: the server's ones (as plain objects with fewer members) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<AreaBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many area blips AreaBlip.all holds. */
    static readonly count: number;
    /** As Blip.get, but null for a blip of another kind. */
    static get(id: number): AreaBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as AreaBlip.get. */
    static getByID(id: number): AreaBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's area blip with that id, as a plain object; null for none and for a blip of another kind. */
    static getByRemoteID(id: number): { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** As Blip.getByScriptID, for area blips only: null for 0, for none and for a blip of another kind. */
    static getByScriptID(scriptID: number): AreaBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Opacity 0..255 (clamped, truncated), 255 by default; sent as SET_BLIP_ALPHA. */
    alpha: number;
    /** Sent as SET_BLIP_AS_MISSION_CREATOR_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    asMissionCreator: boolean;
    /** Area (11) for an area blip, as BlipType. Assigning Destination (4) or Radius (7) makes it that kind where it is: GTA cannot change a blip's kind, so the blip is made again (a new scriptID) and given what was set on it, and the class follows; a radius blip gets 100 m, and any other type throws a RangeError. */
    blipType: number;
    /** Sent as SET_BLIP_BRIGHT once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    bright: boolean;
    /** GTA's blip category (SET_BLIP_CATEGORY), truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. */
    category: number;
    /** Colour index (BlipColor), 0 by default; clamped to 0..255 and truncated (SET_BLIP_COLOUR). */
    color: number;
    /** Sent as SHOW_CREW_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    crewIndicatorVisible: boolean;
    /** Removes the key from the blip's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Call `destroy()` only while `valid` is true. Repeating the call throws "Invalid base object". Only `id` and `valid` remain readable. Removal fires `baseObjectRemove`. Only the server removes its own objects. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it shows in: the local player's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated, and checked again with each update of the local player. */
    dimension: number;
    /** GTA's display mode (SET_BLIP_DISPLAY), 2 by default, an integer of at least 0; 0 is sent instead while the blip is hidden (visible false or another dimension). */
    display: number;
    /** Fades the blip to opacity 0..255 (clamped) over duration ms, at least 0 (SET_BLIP_FADE); does nothing before GTA has the blip or after destroy(). */
    fade(opacity: number, duration: number): void;
    /** Sent as SET_BLIP_FLASHES once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    flashes: boolean;
    /** Sent as SET_BLIP_FLASHES_ALTERNATE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    flashesAlternate: boolean;
    /** Flash interval in ms (SET_BLIP_FLASH_INTERVAL), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. */
    flashInterval: number;
    /** How long the blip flashes, in ms (SET_BLIP_FLASH_TIMER), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. */
    flashTimer: number;
    /** Sent as SHOW_FRIEND_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key, undefined for none: the blip's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K, unknown>;
    /** The keys of the blip's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Always undefined: a local blip has no synced metadata. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K, unknown>;
    /** Always []: a local blip has no synced metadata. */
    getSyncedMetaKeys(): string[];
    /** A GTA text label to name the blip with (SET_BLIP_NAME_FROM_TEXT_FILE), empty by default; while set it wins over name, and assigning name clears it. */
    gxtName: string;
    /** Whether the blip's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always false: a local blip has no synced metadata. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees (SET_BLIP_ROTATION_WITH_FLOAT); sent again when a blipType change makes the blip anew. 0 until assigned. */
    heading: number;
    /** Sent as SHOW_HEADING_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    headingIndicatorVisible: boolean;
    /** Sent as SET_BLIP_HIGH_DETAIL once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    highDetail: boolean;
    /** Negative (-1, -2 ...), unique among this client's local blips. */
    readonly id: number;
    /** Always false: only a point blip can be put on an entity. */
    readonly isAttached: false;
    /** Enables GTA’s friendly blip colour. Defaults to false. Turning it off restores the assigned colour. */
    isFriendly: boolean;
    /** Always true: a blip made on this client is for no one player, in whatever dimension. */
    readonly isGlobal: boolean;
    /** Sent as SET_BLIP_HIDDEN_ON_LEGEND once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    isHiddenOnLegend: boolean;
    /** Sent as SET_BLIP_AS_MINIMAL_ON_EDGE, the native shrinked uses too, so the last assignment of either wins (shrinked when a blipType change makes the blip anew); false until assigned. */
    isMinimalOnEdge: boolean;
    /** True for a blip of the server, false for one this client made. */
    readonly isRemote: boolean;
    /** Sent as SET_BLIP_SHORT_HEIGHT_THRESHOLD once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    isShortHeightThreshold: boolean;
    /** True while GTA has the blip, it is visible and its dimension matches the local player's. */
    readonly isStreamedIn: boolean;
    /** The name in the map legend, empty by default; assigning clears gxtName and names the blip with BEGIN_TEXT_COMMAND_SET_BLIP_NAME. */
    name: string;
    /** Number shown on the blip (SHOW_NUMBER_ON_BLIP), truncated; a negative one hides it (HIDE_NUMBER_ON_BLIP). -1 until assigned. */
    number: number;
    /** Sent as SHOW_OUTLINE_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    outlineIndicatorVisible: boolean;
    /** Its position, a copy; assigning moves it (SET_BLIP_COORDS), a missing or non-numeric component becoming 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. */
    priority: number;
    /** Assigning true pulses the blip once (PULSE_BLIP); false sends nothing, and the value read is only what was assigned. */
    pulse: boolean;
    /** Always 1: the runtime keeps no reference count of its objects. */
    readonly refCount: 1;
    /** The server's id of a blip of the server; 0 for one this client made. */
    readonly remoteId: number;
    /** The server's id of a blip of the server; 0 for one this client made. */
    readonly remoteID: number;
    /** Whether GTA draws a GPS route to the blip (SET_BLIP_ROUTE), false by default. */
    route: boolean;
    /** Colour index of the GPS route (SET_BLIP_ROUTE_COLOUR), clamped to 0..255 and truncated; 0 by default. */
    routeColor: number;
    /** 1 by default, at least 0. An area is drawn at its size alone: assigning only keeps the number, for a blipType change to another kind. */
    scale: number;
    /** GTA's handle of the blip: 0 until GTA has made it and after destroy(); a blipType change makes the blip again with a new handle. */
    readonly scriptID: number;
    /** Secondary colour (SET_BLIP_SECONDARY_COLOUR): an {r, g, b} object, each clamped to 0..255, or a number 0xRRGGBBAA; read back as assigned, {r: 0, g: 0, b: 0, a: 255} by default. */
    secondaryColor: number | { r?: number; g?: number; b?: number; a?: number };
    /** Stores the value under the key in the blip's own metadata on this client and fires metaChange (blip, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta, unknown>): void;
    /** Shown on the minimap only nearby (SET_BLIP_AS_SHORT_RANGE), false by default. */
    shortRange: boolean;
    /** Draws the blip's sight cone (SET_BLIP_SHOW_CONE, hue 0); sent again when a blipType change makes the blip anew, false until assigned. */
    showCone: boolean;
    /** Sent as SET_BLIP_AS_MINIMAL_ON_EDGE, the native isMinimalOnEdge uses too, so the last assignment of either wins (shrinked when a blipType change makes the blip anew); false until assigned. */
    shrinked: boolean;
    /** The area's width (x) and height (y) in metres as given to the constructor, a negative one becoming 0; assigning resizes it (SET_BLIP_SCALE_2D). */
    get size(): Vector2;
    set size(value: Vector2Like);
    /** Icon (BlipSprite), 1 by default; truncated, at least 0 (SET_BLIP_SPRITE). */
    sprite: number;
    /** Sent as SHOW_TICK_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4). */
    readonly type: 4;
    /** Sent as SET_BLIP_USE_HEIGHT_INDICATOR_ON_EDGE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    useHeightIndicatorOnEdge: boolean;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
    /** Shows or hides the blip (display 0 while hidden), true by default. */
    visible: boolean;
    /** Resolves once GTA has made the blip (after a blipType change, the new one); rejects with the error when making it failed. */
    waitForSpawn(): Promise<void>;
}

export class Audio {
    constructor(url?: string, volume?: number);
    /** Every Audio not yet destroyed, of every resource. */
    static readonly all: Audio[];
    /** The number of Audio.all. */
    static readonly count: number;
    /** The same as new Audio(url, volume): volume 0..1 (clamped), default 1; nothing loads before play(). A path is a file of the resource that creates it ("@name/path" one of another resource), and the URL must be on the server's own hosts (checked when it first loads). */
    static create(url: string, volume?: number): Audio;
    /** The Audio with this id; null when there is none or it was destroyed. */
    static getByID(id: number): Audio | null;
    /** The number 0. Nothing in the runtime reads it: where an Audio is heard is set with addOutput (an AudioOutputFrontend, AudioOutputWorld or AudioOutputAttached). */
    static readonly OutputFrontend: number;
    /** The number 1. Nothing in the runtime reads it: where an Audio is heard is set with addOutput (an AudioOutputFrontend, AudioOutputWorld or AudioOutputAttached). */
    static readonly OutputWorld: number;
    /** Starts a sound. Reuse it or call `destroy()` on `streamEnded` and `error`. Playback is independent of its outputs. */
    static playFrontend(url: string, volume?: number): Audio;
    /** Plays the audio through this output; from then on an Audio not made by playFrontend is heard only through its outputs. null, a destroyed output or one already added is ignored; anything else that is not an AudioOutput throws a TypeError. */
    addOutput(output: AudioOutput): void;
    /** An AudioCategory name or hash, "" for none: a change of that category's volume from GTA's own level scales the audio's. */
    category: string | number;
    /** Playback position in seconds, as the player last reported it (a few times a second while playing); 0 before the first play() or seek(). Assigning moves playback there (negative counts as 0) without firing streamSeek, and is ignored before the first play() or seek(). */
    currentTime: number;
    /** Removes the key from this Audio's own metadata (setMeta); the metadata lives in this object only. */
    deleteMeta(key: string): void;
    /** Stops playback, removes listeners and detaches the outputs. Destroy unused outputs separately. Further calls do nothing. The resource also releases its audio when it stops. */
    destroy(): void;
    /** The same as maxTime: the length in seconds once the player knows it, else 0 (also for a stream without an end). */
    readonly duration: number;
    /** Returns this resource's listeners for the event. Without a name, returns generic listeners. */
    getEventListeners<E extends string | null = null>(eventName?: E): Array<ListenerFor<AudioEventHandlers, E>>;
    /** The value setMeta stored under the key; undefined when there is none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomAudioMeta, K>;
    /** A copy of the outputs addOutput added; a destroyed output leaves the list. */
    getOutputs(): AudioOutput[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Its id for Audio.getByID, unique on this client. */
    readonly id: number;
    /** True for an Audio made by Audio.playFrontend: it is heard whatever its outputs. */
    readonly isFrontend: boolean;
    /** Whether playback starts over at the end; default false. Assigning applies to the loaded audio at once, and a value set before it loads (or before a new source) reaches the player when it does. */
    loop: boolean;
    /** Reads loop. Assigning sets loop and applies it to the loaded audio at once. */
    looped: boolean;
    /** The length in seconds once the player knows it; 0 before the audio loads and for a stream without an end. */
    readonly maxTime: number;
    /** Removes the listener from that event: every registration of it this resource made with on or once. */
    off<E extends string>(eventName: E, callback: ListenerFor<AudioEventHandlers, E>): void;
    /** Adds a listener: inited (once per source, when it can first play), streamStarted, streamPaused, streamEnded, streamReset, streamSeek (seconds), error (code, message) or volumeChange (volume). Adding the same function again does nothing; the handle's destroy() removes it. */
    on<E extends string>(eventName: E, callback: ListenerFor<AudioEventHandlers, E>): VarionEventHandle;
    /** Like on, for the next such event only. */
    once<E extends string>(eventName: E, callback: ListenerFor<AudioEventHandlers, E>): VarionEventHandle;
    /** Pauses playback (streamPaused follows); play() resumes it. Does nothing before the first play() or after destroy(). */
    pause(): void;
    /** Starts or resumes playback, loading the URL the first time, and resolves once it plays. When playback fails or the URL is not allowed, the error listeners get (code, message) and the promise rejects; it never counts as an unhandled rejection. On a destroyed audio it rejects only. With no URL it resolves at once and plays nothing. */
    play(): Promise<void>;
    /** Playback speed, 1 by default, kept within 0.1..4 (0 or a non-number counts as 1). A rate set before the audio loads, or before a new source, applies when it loads. */
    playbackRate: number;
    /** True while the audio plays, as the player reports it; false before the first play() and once it is paused, stopped or ended. */
    readonly playing: boolean;
    /** Stops playing the audio through this output; an Audio left without outputs is silent unless playFrontend made it. */
    removeOutput(output: AudioOutput): void;
    /** stop(), then fires streamReset. */
    reset(): void;
    /** Moves playback to that time in seconds (negative counts as 0) and fires streamSeek with it. Throws on a destroyed audio; does nothing without a URL. */
    seek(seconds: number): void;
    /** Stores a value under the key in this Audio's own metadata, or each entry of an object. Only this object holds it; destroy() clears it. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomAudioMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomAudioMeta>): void;
    /** The same as assigning volume. */
    setVolume(volume: number): void;
    /** The URL or path given, "" for none. A path is a file of the resource that made the Audio ("/sounds/a.mp3" and "sounds/a.mp3" alike), "@name/path" a file of resource name. Assigning another pauses the audio and drops what was loaded; the next play() loads the new source and checks its host then. */
    source: string;
    /** Pauses and rewinds to the start. Does nothing before the first play() or after destroy(). */
    stop(): void;
    /** The same as source. */
    url: string;
    /** True until destroy(); a resource's audio is destroyed when the resource stops. */
    readonly valid: boolean;
    /** Its own volume, 0..1 (clamped), scaled by its category (Audio#category) and its outputs'. Assigning another value fires volumeChange with it. */
    volume: number;
}

export const AudioCategories: {
    readonly Ambience: "ambience";
    readonly AmbienceBirds: "ambience_birds";
    readonly AmbienceCollectables: "ambience_collectables";
    readonly AmbienceGeneral: "ambience_general";
    readonly AmbienceIndustrial: "ambience_industrial";
    readonly AmbienceInsects: "ambience_insects";
    readonly AmbienceMusic: "ambience_music";
    readonly AmbienceSpeech: "ambience_speech";
    readonly AmbienceWeather: "ambience_weather";
    readonly AnimalsFootsteps: "animals_footsteps";
    readonly Collisions: "collisions";
    readonly CollisionsCloth: "collisions_cloth";
    readonly CollisionsGlass: "collisions_glass";
    readonly CollisionsLouder: "collisions_louder";
    readonly CollisionsScripted: "collisions_scripted";
    readonly CollisionsVehiclesGlass: "collisions_vehicles_glass";
    readonly Cutscenes: "cutscenes";
    readonly Doors: "doors";
    readonly DoorsLoud: "doors_loud";
    readonly Fire: "fire";
    readonly FireLouder: "fire_louder";
    readonly FrontendGameLoud: "frontend_game_loud";
    readonly FrontendMenu: "frontend_menu";
    readonly FrontendMenuLoud: "frontend_menu_loud";
    readonly FrontendRadio: "frontend_radio";
    readonly GameWorld: "game_world";
    readonly HUD: "hud";
    readonly InteractiveMusic: "interactive_music";
    readonly Melee: "melee";
    readonly Music: "music";
    readonly MusicLoading: "music_loading";
    readonly Peds: "peds";
    readonly PedsClothing: "peds_clothing";
    readonly PedsCollisions: "peds_collisions";
    readonly PedsCollisionsLoud: "peds_collisions_loud";
    readonly PedsWind: "peds_wind";
    readonly Radio: "radio";
    readonly Score: "score";
    readonly Scripted: "scripted";
    readonly ScriptedAlarms: "scripted_alarms";
    readonly ScriptedLouder: "scripted_louder";
    readonly ScriptedTV: "scripted_tv";
    readonly Speech: "speech";
    readonly SpeechAmbient: "speech_ambient";
    readonly SpeechBreathing: "speech_breathing";
    readonly SpeechPain: "speech_pain";
    readonly SpeechScripted: "speech_scripted";
    readonly Underwater: "underwater";
    readonly UnderwaterLoud: "underwater_loud";
    readonly UnderwaterMuted: "underwater_muted";
    readonly UnderwaterSwimming: "underwater_swimming";
    readonly Vehicles: "vehicles";
    readonly VehiclesBicycles: "vehicles_bicycles";
    readonly VehiclesBicyclesMechanical: "vehicles_bicycles_mechanical";
    readonly VehiclesBoatsEngines: "vehicles_boats_engines";
    readonly VehiclesBoatsWater: "vehicles_boats_water";
    readonly VehiclesBrakes: "vehicles_brakes";
    readonly VehiclesCarBy: "vehicles_car_by";
    readonly VehiclesChassisRattle: "vehicles_chassis_rattle";
    readonly VehiclesDoors: "vehicles_doors";
    readonly VehiclesEnginesCooling: "vehicles_engines_cooling";
    readonly VehiclesEnginesDamage: "vehicles_engines_damage";
    readonly VehiclesEnginesIgnition: "vehicles_engines_ignition";
    readonly VehiclesEnginesIntake: "vehicles_engines_intake";
    readonly VehiclesEnginesLoud: "vehicles_engines_loud";
    readonly VehiclesEnginesReflections: "vehicles_engines_reflections";
    readonly VehiclesEnginesStartup: "vehicles_engines_startup";
    readonly VehiclesExtrasLoud: "vehicles_extras_loud";
    readonly VehiclesHelis: "vehicles_helis";
    readonly VehiclesHelisDistant: "vehicles_helis_distant";
    readonly VehiclesHorns: "vehicles_horns";
    readonly VehiclesHornsLoud: "vehicles_horns_loud";
    readonly VehiclesPlanes: "vehicles_planes";
    readonly VehiclesPlanesClose: "vehicles_planes_close";
    readonly VehiclesPlanesDistant: "vehicles_planes_distant";
    readonly VehiclesPlanesExtras: "vehicles_planes_extras";
    readonly VehiclesPlanesJet: "vehicles_planes_jet";
    readonly VehiclesPlanesProp: "vehicles_planes_prop";
    readonly VehiclesSirens: "vehicles_sirens";
    readonly VehiclesSuspension: "vehicles_suspension";
    readonly VehiclesTrain: "vehicles_train";
    readonly VehiclesTrainBrakes: "vehicles_train_brakes";
    readonly VehiclesTrainCarriage: "vehicles_train_carriage";
    readonly VehiclesTrainClack: "vehicles_train_clack";
    readonly VehiclesWheels: "vehicles_wheels";
    readonly VehiclesWheelsLoud: "vehicles_wheels_loud";
    readonly VehiclesWheelsSkids: "vehicles_wheels_skids";
    readonly Water: "water";
    readonly WaterLoud: "water_loud";
    readonly WaterOcean: "water_ocean";
    readonly WaterRiver: "water_river";
    readonly WaterSwimming: "water_swimming";
    readonly Weapons: "weapons";
    readonly WeaponsExplosions: "weapons_explosions";
    readonly WeaponsExplosionsLoud: "weapons_explosions_loud";
    readonly WeaponsGuns: "weapons_guns";
    readonly Weather: "weather";
    readonly WeatherRain: "weather_rain";
    readonly WeatherRainHeavy: "weather_rain_heavy";
    readonly WeatherRainProps: "weather_rain_props";
    readonly WeatherThunder: "weather_thunder";
    readonly WeatherWind: "weather_wind";
    readonly WeatherWindFoliage: "weather_wind_foliage";
    readonly x011F1827: "0x011F1827";
    readonly x01E27C7E: "0x01E27C7E";
    readonly x02C7B342: "0x02C7B342";
    readonly x03D39751: "0x03D39751";
    readonly x044986F4: "0x044986F4";
    readonly x05403EE1: "0x05403EE1";
    readonly x05D22F30: "0x05D22F30";
    readonly x0607FDB8: "0x0607FDB8";
    readonly x0BE5A8C0: "0x0BE5A8C0";
    readonly x0D3C9D38: "0x0D3C9D38";
    readonly x0E212957: "0x0E212957";
    readonly x0E4CF672: "0x0E4CF672";
    readonly x11034592: "0x11034592";
    readonly x11D52176: "0x11D52176";
    readonly x1C507071: "0x1C507071";
    readonly x1E51E02F: "0x1E51E02F";
    readonly x1F418253: "0x1F418253";
    readonly x1FF21B89: "0x1FF21B89";
    readonly x20230050: "0x20230050";
    readonly x25E385A7: "0x25E385A7";
    readonly x266E012E: "0x266E012E";
    readonly x291E7FD7: "0x291E7FD7";
    readonly x2BA33BE9: "0x2BA33BE9";
    readonly x2EED1D0A: "0x2EED1D0A";
    readonly x2F34D6FC: "0x2F34D6FC";
    readonly x31A9A815: "0x31A9A815";
    readonly x32157574: "0x32157574";
    readonly x368CC071: "0x368CC071";
    readonly x3874EB6C: "0x3874EB6C";
    readonly x39736A51: "0x39736A51";
    readonly x3A52AFA3: "0x3A52AFA3";
    readonly x3AA35DEF: "0x3AA35DEF";
    readonly x3C496EED: "0x3C496EED";
    readonly x3EB27392: "0x3EB27392";
    readonly x3F6594E4: "0x3F6594E4";
    readonly x414231B5: "0x414231B5";
    readonly x41ACDDFF: "0x41ACDDFF";
    readonly x44E21C90: "0x44E21C90";
    readonly x45EB536F: "0x45EB536F";
    readonly x4E8BCAED: "0x4E8BCAED";
    readonly x4FFD9CA5: "0x4FFD9CA5";
    readonly x52BA33D4: "0x52BA33D4";
    readonly x53B27328: "0x53B27328";
    readonly x585863F0: "0x585863F0";
    readonly x5A6165D9: "0x5A6165D9";
    readonly x6244F855: "0x6244F855";
    readonly x63614939: "0x63614939";
    readonly x639A44A4: "0x639A44A4";
    readonly x6805AAC2: "0x6805AAC2";
    readonly x6A3DD9A1: "0x6A3DD9A1";
    readonly x6C742462: "0x6C742462";
    readonly x6D867E97: "0x6D867E97";
    readonly x6F56A5DC: "0x6F56A5DC";
    readonly x75FB2B65: "0x75FB2B65";
    readonly x781669E6: "0x781669E6";
    readonly x7A6F1418: "0x7A6F1418";
    readonly x80722AAA: "0x80722AAA";
    readonly x85B8BFD4: "0x85B8BFD4";
    readonly x85DBC375: "0x85DBC375";
    readonly x864AAAB9: "0x864AAAB9";
    readonly x88EEAE72: "0x88EEAE72";
    readonly x8A91FE75: "0x8A91FE75";
    readonly x9205C7A1: "0x9205C7A1";
    readonly x933E72C3: "0x933E72C3";
    readonly x94821026: "0x94821026";
    readonly x9748F077: "0x9748F077";
    readonly x992F6CB7: "0x992F6CB7";
    readonly x9B60B77E: "0x9B60B77E";
    readonly x9C6A4771: "0x9C6A4771";
    readonly xA4D158B0: "0xA4D158B0";
    readonly xA6A84701: "0xA6A84701";
    readonly xA6DA13DC: "0xA6DA13DC";
    readonly xA95BF404: "0xA95BF404";
    readonly xAA0678B2: "0xAA0678B2";
    readonly xAC3F546D: "0xAC3F546D";
    readonly xACA58232: "0xACA58232";
    readonly xB2681B31: "0xB2681B31";
    readonly xB421C2DC: "0xB421C2DC";
    readonly xB4C14B9C: "0xB4C14B9C";
    readonly xB607457F: "0xB607457F";
    readonly xB9CB44C7: "0xB9CB44C7";
    readonly xBAD598C7: "0xBAD598C7";
    readonly xBC11E471: "0xBC11E471";
    readonly xBC72B5EB: "0xBC72B5EB";
    readonly xBCE6F3E0: "0xBCE6F3E0";
    readonly xBF162C33: "0xBF162C33";
    readonly xC4872161: "0xC4872161";
    readonly xC701057A: "0xC701057A";
    readonly xC7D71D61: "0xC7D71D61";
    readonly xC8B2D787: "0xC8B2D787";
    readonly xCB2382B4: "0xCB2382B4";
    readonly xCD3365DE: "0xCD3365DE";
    readonly xCFF0C1C2: "0xCFF0C1C2";
    readonly xD2626419: "0xD2626419";
    readonly xD3594A47: "0xD3594A47";
    readonly xD4AE89CA: "0xD4AE89CA";
    readonly xD59675EA: "0xD59675EA";
    readonly xDA38F55D: "0xDA38F55D";
    readonly xDCA3CC61: "0xDCA3CC61";
    readonly xDF9CFFD4: "0xDF9CFFD4";
    readonly xE3FAF7D3: "0xE3FAF7D3";
    readonly xE86DF43F: "0xE86DF43F";
    readonly xE8C16DEA: "0xE8C16DEA";
    readonly xEA1277B9: "0xEA1277B9";
    readonly xEA185B02: "0xEA185B02";
    readonly xEB0390D7: "0xEB0390D7";
    readonly xEB0865AB: "0xEB0865AB";
    readonly xED39E59D: "0xED39E59D";
    readonly xF05AAEDD: "0xF05AAEDD";
    readonly xF0E66096: "0xF0E66096";
    readonly xF1754C85: "0xF1754C85";
    readonly xF2C3426E: "0xF2C3426E";
    readonly xF3196F77: "0xF3196F77";
    readonly xF48DE3B3: "0xF48DE3B3";
    readonly xF4908CAD: "0xF4908CAD";
    readonly xF4FABC2A: "0xF4FABC2A";
    readonly xF7954E76: "0xF7954E76";
    readonly xF7C35252: "0xF7C35252";
    readonly xF841C9F9: "0xF841C9F9";
    readonly xF846B110: "0xF846B110";
    readonly xFB40B82B: "0xFB40B82B";
    readonly xFDB42EDF: "0xFDB42EDF";
    readonly xFF7A0598: "0xFF7A0598";
};

export class AudioCategory {
    constructor(name: string | number);
    /** The same as getForName. */
    static get(name: string | number): AudioCategory;
    /** GTA's audio category of that name (or hash): one object per category. In game it throws "Failed to get audio category" when GTA has none of that name, and an error naming the cause when GTA's categories cannot be reached on this game build. */
    static getForName(categoryName: string | number): AudioCategory;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    distanceReverbDamping: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. GTA's own value comes back when the player leaves the server. */
    distanceRolloffScale: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    environmentalFilterDamping: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    environmentalLoudness: number;
    /** GTA's high-pass cutoff of the category in Hz, a whole number (int16); throws without the game or when the category cannot be reached. */
    highPassFilterCutoff: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    interiorReverbDamping: number;
    /** GTA's low-pass cutoff of the category in Hz, a whole number (int16); throws without the game or when the category cannot be reached. */
    lowPassFilterCutoff: number;
    /** The category's name; a number assigned reads back as text. Assigning points this object at that category. */
    get name(): string;
    set name(value: string | number);
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    occlusionDamping: number;
    /** GTA's pitch of the category, a whole number (int16: written truncated and kept within -32768..32767); throws without the game or when the category cannot be reached. */
    pitch: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    plateauRolloffScale: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    sourceReverbDamping: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    stonedWetLevel: number;
    /** GTA's value of the category, read and written in the game; throws without the game or when the category cannot be reached. */
    underwaterWetLevel: number;
    /** GTA's volume of the category, in decibels (its own level, often 0, is what GTA set): it changes every game sound of the category, until the player leaves the server. Its change from GTA's own level also scales Varion's Audio and AudioOutput of the category (never above their own volume). Without the game it is only kept here, default 0. */
    volume: number;
}

/** Up to 16 effects apply to all outputs and voices sharing the filter name. Higher priority runs first, then insertion order. Values are clamped to range. Non-finite input throws TypeError. Pass the returned handle to removeEffect. */
export class AudioFilter {
    /** Wraps a filter in an AudioFilter: a number is kept as an unsigned 32-bit hash (0 for a non-number), a name ("phone") is hashed. AudioFilter.create(nameOrHash) returns the same object for the same hash. */
    constructor(hash: number | string);
    /** The AudioFilter of a name (hashed) or hash, the same object for the same hash. */
    static create(nameOrHash: string | number): AudioFilter;
    /** Sweeps a resonant band-pass filter 0–10 times per second from 0–1000 Hz up to 10 octaves higher. Dry and wet gains range from −2 to 2, feedback from −1 to 1. */
    addAutowahEffect(fDryMix: number, fWetMix: number, fFeedback: number, fRate: number, fRange: number, fFreq: number, priority: number): number;
    /** Filter IDs are 0 low-pass, 1 high-pass, 2 band-pass (0 dB peak), 3 band-pass (peak Q), 4 notch, 5 all-pass, 6 peaking, 7 low shelf, 8 high shelf. Centre uses Hz and gain uses dB. Nonzero bandwidth in octaves overrides Q. Shelf slope ranges from 0 to 1. */
    addBqfEffect(lFilter: number, fCenter: number, fGain: number, fBandwidth: number, fQ: number, fS: number, priority: number): number;
    /** Sweeps between the minimum and maximum delays (0–6000 ms) at 0–1000 ms per second. Dry and wet gains range from −2 to 2, feedback from −1 to 1. */
    addChorusEffect(fDryMix: number, fWetMix: number, fFeedback: number, fMinSweep: number, fMaxSweep: number, fRate: number, priority: number): number;
    /** Output gain ranges from −60 to 60 dB, threshold from −60 to 0 dB and ratio starts at 1. Attack takes 0.01–1000 ms, release 0.01–5000 ms. */
    addCompressor2Effect(fGain: number, fThreshold: number, fRatio: number, fAttack: number, fRelease: number, priority: number): number;
    /** Dynamic amplification. `fTarget` and `fRate` range from 0 to 1. Rate closes a fraction of the gap every 10 ms. `fQuiet` blocks boosts below its threshold. `fGain` sets initial gain and `fDelay` is the wait in seconds after a cut. */
    addDampEffect(fTarget: number, fQuiet: number, fRate: number, fGain: number, fDelay: number, priority: number): number;
    /** Drive ranges from 0 to 5, dry and wet gains from −5 to 5, feedback from −1 to 1 and output volume from 0 to 2. */
    addDistortionEffect(fDrive: number, fDryMix: number, fWetMix: number, fFeedback: number, fVolume: number, priority: number): number;
    /** Delay ranges from 0 to 6 s (at least one sample). Dry and wet gains range from −2 to 2, feedback from −1 to 1. */
    addEcho4Effect(fDryMix: number, fWetMix: number, fFeedback: number, fDelay: number, priority: number): number;
    /** Dry and wet gains default to 0 and 1. Room size, damping and width range from 0 to 1. Mode 1 freezes the reverb tail. */
    addFreeverbEffect(fDryMix: number, fWetMix: number, fRoomSize: number, fDamp: number, fWidth: number, lMode: number, priority: number): number;
    /** Adds a peaking band numbered 0–63. Centre is in Hz and gain in dB (−60 to 60). Nonzero bandwidth (0–10 octaves) takes precedence over Q (0–30). */
    addPeakeqEffect(lBand: number, fBandwidth: number, fQ: number, fCenter: number, fGain: number, priority: number): number;
    /** Sweeps four all-pass stages 0–10 times per second from 0–1000 Hz up to 10 octaves higher. Dry and wet gains range from −2 to 2, feedback from −1 to 1. */
    addPhaserEffect(fDryMix: number, fWetMix: number, fFeedback: number, fRate: number, fRange: number, fFreq: number, priority: number): number;
    /** Pitch factor ranges from 0.5 to 2. At 1, use −12 to 12 semitones. FFT size must be a power of two from 256 to 8192, overlap 4–32. Latency is `lFFTsize - lFFTsize / lOsamp` samples. */
    addPitchshiftEffect(fPitchShift: number, fSemitones: number, lFFTsize: number, lOsamp: number, priority: number): number;
    /** Rotates the stereo image at −100 to 100 turns per second. Negative rates reverse direction. Mono is unchanged. */
    addRotateEffect(fRate: number, priority: number): number;
    /** Sets linear gain from 0 to 10. Channels −1 (default) and 0 select all, 1 selects left, 2 right and 3 both. */
    addVolumeEffect(fVolume: number, priority: number, channel?: number): number;
    /** A category hash kept with the filter (a name assigned is hashed); 0 by default. Varion's filtered sound does not play through GTA's categories, so it changes nothing else. */
    get audioCategory(): number;
    set audioCategory(value: number | string);
    /** The filter's hash, an unsigned 32-bit number. */
    readonly hash: number;
    /** Takes the effect of that handle off the filter: true, or false when the filter has no such effect. A filter left with no effects is its preset again (walkietalkie, phone, underwater) or changes nothing. */
    removeEffect(hfxHandler: number): boolean;
    /** Text of the form "AudioFilter{ hash: N }", the hash in decimal. */
    toString(): string;
}

export class AudioOutput {
    /** No instances of its own: create an AudioOutputFrontend, AudioOutputWorld or AudioOutputAttached. */
    private constructor();
    /** Every audio output not yet destroyed, of every kind and resource. */
    static readonly all: AudioOutput[];
    /** The number of AudioOutput.all. */
    static readonly count: number;
    /** The output with this id, of any kind; null when there is none or it was destroyed. */
    static getByID(id: number): AudioOutput | null;
    /** A category hash: hash("radio") when the constructor got none, 0 for none. A change of that AudioCategory's volume from GTA's own level scales the output's volume. */
    category: number;
    /** Takes the output off every Audio and WebView that uses it; valid turns false and later calls do nothing. A resource's outputs are destroyed when the resource stops. */
    destroy(): void;
    /** Applies an `AudioFilter` or `null` to remove it. Empty filters named `walkietalkie`, `phone` or `underwater` use presets. WebViews support only these presets. Invalid values throw `TypeError`. */
    filter: AudioFilter | null;
    /** Its id for getByID; all kinds of output share one numbering. */
    readonly id: number;
    /** While true the output passes no sound; default false. */
    muted: boolean;
    /** True until destroy(). */
    readonly valid: boolean;
    /** The output's volume, 0..1 (default 1; clamped when applied). */
    volume: number;
}

export class AudioOutputAttached {
    constructor(entity: { readonly pos: Vector3Like; readonly valid?: boolean; readonly isStreamedIn?: boolean } | null, categoryHash?: number);
    /** Every output of this kind not yet destroyed. */
    static readonly all: AudioOutputAttached[];
    /** The number of AudioOutputAttached.all. */
    static readonly count: number;
    /** The output of this kind with this id; null when there is none, it is of another kind or it was destroyed. */
    static getByID(id: number): AudioOutputAttached | null;
    /** A category hash: hash("radio") when the constructor got none, 0 for none. A change of that AudioCategory's volume from GTA's own level scales the output's volume. */
    category: number;
    /** Takes the output off every Audio and WebView that uses it; valid turns false and later calls do nothing. A resource's outputs are destroyed when the resource stops. */
    destroy(): void;
    /** The entity the sound follows (anything with pos), null for none. The output is silent while it is null or the entity's valid or isStreamedIn is false; assignable. */
    entity: { readonly pos: Vector3Like; readonly valid?: boolean; readonly isStreamedIn?: boolean } | null;
    /** Applies an `AudioFilter` or `null` to remove it. Empty filters named `walkietalkie`, `phone` or `underwater` use presets. WebViews support only these presets. Invalid values throw `TypeError`. */
    filter: AudioFilter | null;
    /** Its id for getByID; all kinds of output share one numbering. */
    readonly id: number;
    /** Distance from the camera in metres at which the sound fades out completely, 50 by default; volume falls with the square of (1 - distance / maxDistance). 0 or a non-number counts as 50. */
    maxDistance: number;
    /** While true the output passes no sound; default false. */
    muted: boolean;
    /** The entity's pos, or (0, 0, 0) without an entity. */
    readonly pos: Vector3;
    /** True until destroy(). */
    readonly valid: boolean;
    /** The output's volume, 0..1 (default 1; clamped when applied), faded by the camera's distance to the entity: silent beyond maxDistance (50 m by default) and while the entity is not streamed in. */
    volume: number;
}

export class AudioOutputFrontend {
    constructor(categoryHash?: number);
    /** Every output of this kind not yet destroyed. */
    static readonly all: AudioOutputFrontend[];
    /** The number of AudioOutputFrontend.all. */
    static readonly count: number;
    /** The output of this kind with this id; null when there is none, it is of another kind or it was destroyed. */
    static getByID(id: number): AudioOutputFrontend | null;
    /** A category hash: hash("radio") when the constructor got none, 0 for none. A change of that AudioCategory's volume from GTA's own level scales the output's volume. */
    category: number;
    /** Takes the output off every Audio and WebView that uses it; valid turns false and later calls do nothing. A resource's outputs are destroyed when the resource stops. */
    destroy(): void;
    /** Applies an `AudioFilter` or `null` to remove it. Empty filters named `walkietalkie`, `phone` or `underwater` use presets. WebViews support only these presets. Invalid values throw `TypeError`. */
    filter: AudioFilter | null;
    /** Its id for getByID; all kinds of output share one numbering. */
    readonly id: number;
    /** While true the output passes no sound; default false. */
    muted: boolean;
    /** True until destroy(). */
    readonly valid: boolean;
    /** The output's volume, 0..1 (default 1; clamped when applied); a frontend output plays at it wherever the camera is. */
    volume: number;
}

export class AudioOutputWorld {
    constructor(pos: Vector3Like, categoryHash?: number);
    /** Every output of this kind not yet destroyed. */
    static readonly all: AudioOutputWorld[];
    /** The number of AudioOutputWorld.all. */
    static readonly count: number;
    /** The output of this kind with this id; null when there is none, it is of another kind or it was destroyed. */
    static getByID(id: number): AudioOutputWorld | null;
    /** A category hash: hash("radio") when the constructor got none, 0 for none. A change of that AudioCategory's volume from GTA's own level scales the output's volume. */
    category: number;
    /** Takes the output off every Audio and WebView that uses it; valid turns false and later calls do nothing. A resource's outputs are destroyed when the resource stops. */
    destroy(): void;
    /** Applies an `AudioFilter` or `null` to remove it. Empty filters named `walkietalkie`, `phone` or `underwater` use presets. WebViews support only these presets. Invalid values throw `TypeError`. */
    filter: AudioFilter | null;
    /** Its id for getByID; all kinds of output share one numbering. */
    readonly id: number;
    /** Distance from the camera in metres at which the sound fades out completely, 50 by default; volume falls with the square of (1 - distance / maxDistance). 0 or a non-number counts as 50. */
    maxDistance: number;
    /** While true the output passes no sound; default false. */
    muted: boolean;
    /** Where the sound comes from, (0, 0, 0) when none was given. The constructor and an assignment copy the position, and each read gives a new Vector3, so changing the caller's object later does not move the sound; assignable. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** True until destroy(). */
    readonly valid: boolean;
    /** The output's volume, 0..1 (default 1; clamped when applied), faded by the camera's distance to pos: silent beyond maxDistance (50 m by default). */
    volume: number;
}

export class BaseObject {
    /** Only a base class for `instanceof`: the client's world objects, entities and WebSocketClient extend it. The objects come from their own classes (`all`, `get`, `getByID`, constructors) and from events. */
    private constructor();
    /** Looks up an entity, world object or virtual entity group (type 21) by type and ID. Local objects are checked first. Returns `null` if absent. */
    static getByID(type: number, id: number): BaseObjectByID;
    /** Looks up a server object by type and ID, including virtual entity groups (type 21). Returns `null` for local types and missing objects. */
    static getByRemoteID(type: number, remoteId: number): BaseObjectByRemoteID;
    /** Removes what this client made itself (a local entity, blip, marker, checkpoint, colshape, socket ...) at once. What the server made is the server's to remove: its destroy refuses with a warning. */
    destroy(): void;
    /** Its id: a player's or server entity's server id (a native vehicle's or NPC's is the id server scripts know it by, 65536 and up), the local player's own (0 before its first state), a local entity's negative id. A blip, marker, checkpoint or colshape this client made has a negative id of its own kind. A WebSocketClient has its own number. */
    readonly id: number;
    /** True while this entity remains in the snapshot or is bound to this client. The local player needs an ID. Local entities stay valid until destroyed. Reusing an ID does not revive an old reference. */
    readonly valid: boolean;
}

export const BaseObjectType: {
    readonly Audio: number;
    readonly AudioFilter: number;
    readonly AudioOutput: number;
    readonly AudioOutputAttached: number;
    readonly AudioOutputFrontend: number;
    readonly AudioOutputWorld: number;
    readonly Blip: number;
    readonly Checkpoint: number;
    readonly Colshape: number;
    readonly ColShape: number;
    readonly ConnectionInfo: number;
    readonly CustomTexture: number;
    readonly Font: number;
    readonly HttpClient: number;
    readonly LocalObject: number;
    readonly LocalPed: number;
    readonly LocalPlayer: number;
    readonly LocalVehicle: number;
    readonly Marker: number;
    readonly Object: number;
    readonly Ped: number;
    readonly Player: number;
    readonly RmlDocument: number;
    readonly RmlElement: number;
    readonly Size: number;
    readonly TextLabel: number;
    readonly Vehicle: number;
    readonly VirtualEntity: number;
    readonly VirtualEntityGroup: number;
    readonly VoiceChannel: number;
    readonly WebSocketClient: number;
    readonly WebView: number;
};

export class Blip {
    /** Base class of the blips this client creates (PointBlip, RadiusBlip, AreaBlip): `new Blip()` throws a TypeError. `Blip.all`, `Blip.get(id)` and `Blip.getByRemoteID(id)` also give the server's blips, which answer `instanceof` with Blip and the class of their kind. */
    private constructor();
    /** The server's blips this client has shown, as plain objects with fewer members (assigning their members changes them for this client only; while one is hidden here by the dimension rule it reads scriptID 0, and one the server removes leaves the list), then the local blips of every resource. A new array on each read. */
    static readonly all: Array<Blip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many blips Blip.all holds. */
    static readonly count: number;
    /** A local blip by its id (negative), else the server's blip by its id; null for none. */
    static get(id: number): Blip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as Blip.get. */
    static getByID(id: number): Blip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's blip with that id, as a plain object; null for none (local blips are not searched). */
    static getByRemoteID(id: number): { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The blip with this GTA handle, local ones searched first, then the server's that GTA shows now; null for 0 and for none. */
    static getByScriptID(scriptID: number): Blip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Opacity 0..255 (clamped, truncated), 255 by default; sent as SET_BLIP_ALPHA. On the server's blip, assigning changes it for this client only. */
    alpha: number;
    /** Sent as SET_BLIP_AS_MISSION_CREATOR_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    asMissionCreator: boolean;
    /** Switches between Destination, Radius and Area by recreating the blip with a new `scriptID`. Defaults to 100 m or 100 × 100 m. Other types throw `RangeError`. */
    blipType: number;
    /** Sent as SET_BLIP_BRIGHT once GTA has the blip, and again when a blipType change makes it anew; false until assigned. On the server's blip, assigning changes it for this client only. */
    bright: boolean;
    /** GTA's blip category (SET_BLIP_CATEGORY), truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    category: number;
    /** Colour index (BlipColor), 0 by default; clamped to 0..255 and truncated (SET_BLIP_COLOUR). On the server's blip, assigning recolours it for this client only, unclamped. */
    color: number;
    /** Sent as SHOW_CREW_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    crewIndicatorVisible: boolean;
    /** Removes the key from the blip's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. The server's blip has metadata of this client's own too, gone with the blip. */
    deleteMeta(key: string): void;
    /** Call `destroy()` only while `valid` is true. Repeating the call throws "Invalid base object". Only `id` and `valid` remain readable. Removal fires `baseObjectRemove`. Only the server removes its own objects. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it shows in: the local player's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated, and checked again with each update of the local player. On the server's blip, assigning moves it for this client only. */
    dimension: number;
    /** GTA's display mode (SET_BLIP_DISPLAY), 2 by default, an integer of at least 0; 0 is sent instead while the blip is hidden (visible false or another dimension). On the server's blip, assigning changes it for this client only. */
    display: number;
    /** Fades the blip to opacity 0..255 (clamped) over duration ms, at least 0 (SET_BLIP_FADE); does nothing before GTA has the blip or after destroy(). On the server's blip it runs once on this client's copy, which keeps the opacity it faded to as its alpha. */
    fade(opacity: number, duration: number): void;
    /** Sent as SET_BLIP_FLASHES once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    flashes: boolean;
    /** Sent as SET_BLIP_FLASHES_ALTERNATE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    flashesAlternate: boolean;
    /** Flash interval in ms (SET_BLIP_FLASH_INTERVAL), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    flashInterval: number;
    /** How long the blip flashes, in ms (SET_BLIP_FLASH_TIMER), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    flashTimer: number;
    /** Sent as SHOW_FRIEND_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key, undefined for none: the blip's own metadata on this client. The server's blip has metadata of this client's own too, gone with the blip. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K, unknown>;
    /** The keys of the blip's own metadata (setMeta); getMetaKeys returns the same. The server's blip has metadata of this client's own too, gone with the blip. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. Only local blips have it. */
    getMetaKeys(): string[];
    /** Always undefined on a local blip, which has no synced metadata; the server's blip returns the value the server set for the key, undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K, unknown>;
    /** [] on a local blip; the server's blip lists the keys the server set. */
    getSyncedMetaKeys(): string[];
    /** A GTA text label to name the blip with (SET_BLIP_NAME_FROM_TEXT_FILE), empty by default; while set it wins over name, and assigning name clears it. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    gxtName: string;
    /** Whether the blip's own metadata (setMeta) holds the key. The server's blip has metadata of this client's own too, gone with the blip. */
    hasMeta(key: string): boolean;
    /** Always false on a local blip; the server's blip answers whether the server set the key. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees (SET_BLIP_ROTATION_WITH_FLOAT); sent again when a blipType change makes the blip anew. 0 until assigned. On the server's blip, assigning changes it for this client only. */
    heading: number;
    /** Sent as SHOW_HEADING_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    headingIndicatorVisible: boolean;
    /** Sent as SET_BLIP_HIGH_DETAIL once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    highDetail: boolean;
    /** A local blip's id is negative (-1, -2 ...) and unique on this client; the server's blips have the server's id. */
    readonly id: number;
    /** Whether the blip is on an entity: a PointBlip made on an entity GTA has here, until a blipType change; false for other local blips. The server's blips read whether the server put them on an entity. */
    readonly isAttached: boolean;
    /** Whether GTA shows the blip as friendly (SET_BLIP_AS_FRIENDLY), false until assigned. That native recolours the blip whatever its toggle (false leaves colour 49), so a local blip gets it only while friendly, after its colour (and again when a blipType change makes it anew); turning it off sends it with false and then the blip's colour again. On the server's blip, assigning changes it for this client only. */
    isFriendly: boolean;
    /** Always true on a blip made on this client: it is for no one player, in whatever dimension. Only local blips have it. */
    readonly isGlobal: boolean;
    /** Sent as SET_BLIP_HIDDEN_ON_LEGEND once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip has it too, as this client's own: the server sends none. */
    isHiddenOnLegend: boolean;
    /** GTA's one flag SET_BLIP_AS_MINIMAL_ON_EDGE, behind both shrinked and isMinimalOnEdge: assigning either sets the other; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    isMinimalOnEdge: boolean;
    /** False for a local blip; the server's blips read true. */
    readonly isRemote: boolean;
    /** Sent as SET_BLIP_SHORT_HEIGHT_THRESHOLD once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip has it too, as this client's own: the server sends none. */
    isShortHeightThreshold: boolean;
    /** True while GTA has the blip, it is visible and its dimension matches the local player's. The server's blip reads the same: GTA has it only in the local player's dimension. */
    readonly isStreamedIn: boolean;
    /** The name in the map legend, empty by default; assigning clears gxtName and names the blip with BEGIN_TEXT_COMMAND_SET_BLIP_NAME. On the server's blip, assigning renames it for this client only. */
    name: string;
    /** Number shown on the blip (SHOW_NUMBER_ON_BLIP), truncated; a negative one hides it (HIDE_NUMBER_ON_BLIP). -1 until assigned. On the server's blip, assigning changes it for this client only. */
    number: number;
    /** Sent as SHOW_OUTLINE_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    outlineIndicatorVisible: boolean;
    /** Its position, a copy; assigning moves it (SET_BLIP_COORDS), a missing or non-numeric component becoming 0. On the server's blip, assigning moves it for this client only. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    priority: number;
    /** Assigning true pulses the blip once (PULSE_BLIP); false sends nothing, and the value read is only what was assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    pulse: boolean;
    /** Always 1: the runtime keeps no reference count of its objects. */
    readonly refCount: 1;
    /** The server's id of a blip of the server; 0 for one this client made. */
    readonly remoteId: number;
    /** 0 for a local blip; the server's blips read their id, as remoteId. */
    readonly remoteID: number;
    /** Whether GTA draws a GPS route to the blip (SET_BLIP_ROUTE), false by default. On the server's blip, assigning sets it for this client only, and the client's copy keeps it when it applies the blip again. */
    route: boolean;
    /** Colour index of the GPS route (SET_BLIP_ROUTE_COLOUR), clamped to 0..255 and truncated; 0 by default. The server's blip reads it as an RGBA of the colour the server gave (routeR..routeA), and an RGBA assigned to it goes to this client's copy, which GTA shows as the nearest HUD colour. */
    routeColor: number;
    /** The drawn size's x (size.x), 1 by default; assigning sets a point or radius blip's size to it on both axes (SET_BLIP_SCALE). A radius blip at 1 is drawn at its radius, at any other value with that radius in metres; an area blip is drawn at its size alone. On the server's blip, assigning changes it for this client only. */
    scale: number;
    /** GTA's handle of the blip: 0 until GTA has made it and after destroy(); a blipType change makes the blip again with a new handle. The server's blip reads 0 while it is in another dimension than the local player's, where the client keeps no GTA blip for it. */
    readonly scriptID: number;
    /** Secondary colour (SET_BLIP_SECONDARY_COLOUR): an {r, g, b} object, each clamped to 0..255, or a number 0xRRGGBBAA; read back as assigned, {r: 0, g: 0, b: 0, a: 255} by default. The server's blip reads it as an RGBA, and assigning changes this client's copy. */
    secondaryColor: number | { r?: number; g?: number; b?: number; a?: number };
    /** Stores the value under the key in the blip's own metadata on this client and fires metaChange (blip, key, value, old value); an object sets each of its entries. The server's blip has metadata of this client's own too, gone with the blip. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta, unknown>): void;
    /** Shown on the minimap only nearby (SET_BLIP_AS_SHORT_RANGE), false by default. On the server's blip, assigning changes it for this client only. */
    shortRange: boolean;
    /** Draws the blip's sight cone (SET_BLIP_SHOW_CONE, in the blip's colour, again when the colour changes); sent again when a blipType change makes the blip anew, false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    showCone: boolean;
    /** GTA's one flag SET_BLIP_AS_MINIMAL_ON_EDGE, behind both shrinked and isMinimalOnEdge: assigning either sets the other; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    shrinked: boolean;
    /** SET_BLIP_SCALE_2D: an area blip's width (x) and height (y) in metres; on other blips the drawn scale per axis, {1, 1} by default, whose x is scale. Each at least 0. On the server's blip, assigning changes it for this client only. */
    get size(): Vector2;
    set size(value: Vector2Like);
    /** Icon (BlipSprite), 1 by default; truncated, at least 0 (SET_BLIP_SPRITE). On the server's blip, assigning changes it for this client only. */
    sprite: number;
    /** Sent as SHOW_TICK_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip reads what this client applies to GTA's blip, and assigning changes this client's copy. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4). */
    readonly type: 4;
    /** Sent as SET_BLIP_USE_HEIGHT_INDICATOR_ON_EDGE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. The server's blip has it too, as this client's own: the server sends none. */
    useHeightIndicatorOnEdge: boolean;
    /** True until destroy() or the stop of its resource. The server's blips are valid while this client keeps them. */
    readonly valid: boolean;
    /** Shows or hides the blip (display 0 while hidden), true by default. On the server's blip, assigning shows or hides it for this client only. */
    visible: boolean;
    /** Resolves once GTA has made the blip (after a blipType change, the new one); rejects with the error when making it failed. Only local blips have it. */
    waitForSpawn(): Promise<void>;
}

export const BlipColor: {
    readonly "0": "White";
    readonly "1": "Red";
    readonly "10": "LightBrown";
    readonly "11": "LightGreen";
    readonly "12": "LightBlue";
    readonly "13": "LightPurple";
    readonly "14": "DarkPurple";
    readonly "15": "Cyan";
    readonly "16": "LightYellow";
    readonly "17": "Organe";
    readonly "19": "DarkPink";
    readonly "2": "Green";
    readonly "20": "GraniteGreen";
    readonly "21": "DarkBrown";
    readonly "22": "LightGray";
    readonly "23": "LightPink";
    readonly "24": "LemonGreen";
    readonly "25": "ForestGreen";
    readonly "26": "ElectricBlue";
    readonly "27": "BrightPurple";
    readonly "28": "DarkYellow";
    readonly "3": "Blue";
    readonly "30": "DarkCyan";
    readonly "36": "Beige";
    readonly "40": "DarkGray";
    readonly "41": "PinkRed";
    readonly "46": "Gold";
    readonly "47": "Orange";
    readonly "48": "BrilliantRose";
    readonly "5": "Yellow";
    readonly "50": "MediumPurple";
    readonly "51": "Salmon";
    readonly "52": "DarkGreen";
    readonly "53": "BlizzardBlue";
    readonly "54": "OracleBlue";
    readonly "55": "Silver";
    readonly "58": "EastBay";
    readonly "6": "LightRed";
    readonly "60": "YellowOrange";
    readonly "61": "MulberryPink";
    readonly "62": "AltoGray";
    readonly "63": "JellyBeanBlue";
    readonly "64": "DarkOrange";
    readonly "65": "Mamba";
    readonly "7": "Violet";
    readonly "72": "TransparentBlack";
    readonly "76": "DeepRed";
    readonly "79": "TransparentRed";
    readonly "8": "Pink";
    readonly "80": "TransparentBlue";
    readonly "83": "Purple";
    readonly "9": "LightOrange";
    readonly AltoGray: 62;
    readonly Beige: 36;
    readonly BlizzardBlue: 53;
    readonly Blue: 3;
    readonly BrightPurple: 27;
    readonly BrilliantRose: 48;
    readonly Cyan: 15;
    readonly DarkBrown: 21;
    readonly DarkCyan: 30;
    readonly DarkGray: 40;
    readonly DarkGreen: 52;
    readonly DarkOrange: 64;
    readonly DarkPink: 19;
    readonly DarkPurple: 14;
    readonly DarkYellow: 28;
    readonly DeepRed: 76;
    readonly EastBay: 58;
    readonly ElectricBlue: 26;
    readonly ForestGreen: 25;
    readonly Gold: 46;
    readonly GraniteGreen: 20;
    readonly Green: 2;
    readonly JellyBeanBlue: 63;
    readonly LemonGreen: 24;
    readonly LightBlue: 12;
    readonly LightBrown: 10;
    readonly LightGray: 22;
    readonly LightGreen: 11;
    readonly LightOrange: 9;
    readonly LightPink: 23;
    readonly LightPurple: 13;
    readonly LightRed: 6;
    readonly LightYellow: 16;
    readonly Mamba: 65;
    readonly MediumPurple: 50;
    readonly MulberryPink: 61;
    readonly OracleBlue: 54;
    readonly Orange: 47;
    readonly Organe: 17;
    readonly Pink: 8;
    readonly PinkRed: 41;
    readonly Purple: 83;
    readonly Red: 1;
    readonly Salmon: 51;
    readonly Silver: 55;
    readonly TransparentBlack: 72;
    readonly TransparentBlue: 80;
    readonly TransparentRed: 79;
    readonly Violet: 7;
    readonly White: 0;
    readonly Yellow: 5;
    readonly YellowOrange: 60;
};

export const BlipSprite: {
    readonly "0": "Higher";
    readonly "1": "Lower";
    readonly "10": "WeaponHigher";
    readonly "100": "CarWash";
    readonly "102": "ComedyClub";
    readonly "103": "Darts";
    readonly "104": "DocksHeist";
    readonly "105": "FbiHeist";
    readonly "106": "FbiOfficersStrand";
    readonly "107": "FinaleBankHeist";
    readonly "108": "FinancierStrand";
    readonly "109": "Golf";
    readonly "11": "WeaponLower";
    readonly "110": "GunShop";
    readonly "111": "InternetCafe";
    readonly "112": "MichaelFamilyExile";
    readonly "113": "NiceHouseHeist";
    readonly "114": "RandomFemale";
    readonly "115": "RandomMale";
    readonly "118": "RuralBankHeist";
    readonly "119": "ShootingRange";
    readonly "12": "HigherAI";
    readonly "120": "SolomonStrand";
    readonly "121": "StripClub";
    readonly "122": "Tennis";
    readonly "123": "TrevorFamilyExile";
    readonly "124": "MichaelTrevorFamily";
    readonly "126": "Triathlon";
    readonly "127": "OffRoadRacing";
    readonly "128": "GangCops";
    readonly "129": "GangMexicans";
    readonly "13": "LowerAI";
    readonly "130": "GangBikers";
    readonly "133": "SnitchRed";
    readonly "134": "CriminalCuffKeys";
    readonly "135": "Cinema";
    readonly "136": "MusicVenue";
    readonly "137": "PoliceStationBlue";
    readonly "138": "Airport";
    readonly "139": "CriminalSavedVehicle";
    readonly "14": "PoliceHeliSpin";
    readonly "140": "WeedStash";
    readonly "141": "Hunting";
    readonly "142": "Pool";
    readonly "143": "ObjectiveBlue";
    readonly "144": "ObjectiveGreen";
    readonly "145": "ObjectiveRed";
    readonly "146": "ObjectiveYellow";
    readonly "147": "ArmsDealing";
    readonly "148": "MPFriend";
    readonly "149": "CelebrityTheft";
    readonly "15": "PolicePlaneMove";
    readonly "150": "WeaponAssaultRifle";
    readonly "151": "WeaponBat";
    readonly "152": "WeaponGrenade";
    readonly "153": "WeaponHealth";
    readonly "154": "WeaponKnife";
    readonly "155": "WeaponMolotov";
    readonly "156": "WeaponPistol";
    readonly "157": "WeaponRocket";
    readonly "158": "WeaponShotgun";
    readonly "159": "WeaponSmg";
    readonly "160": "WeaponSniper";
    readonly "161": "MPNoise";
    readonly "162": "PointOfInterest";
    readonly "163": "Passive";
    readonly "164": "UsingMenu";
    readonly "171": "GangCopsPartner";
    readonly "173": "WeaponMinigun";
    readonly "175": "WeaponArmour";
    readonly "176": "PropertyTakeover";
    readonly "177": "GangMexicansHighlight";
    readonly "178": "GangBikersHighlight";
    readonly "179": "TriathlonCycling";
    readonly "180": "TriathlonSwimming";
    readonly "181": "PropertyTakeoverBikers";
    readonly "182": "PropertyTakeoverCops";
    readonly "183": "PropertyTakeoverVagos";
    readonly "184": "Camera";
    readonly "185": "CentreRed";
    readonly "186": "HandcuffKeysBikers";
    readonly "187": "HandcuffKeysVagos";
    readonly "188": "HandcuffsClosedBikers";
    readonly "189": "HandcuffsClosedVagos";
    readonly "192": "CameraBadger";
    readonly "193": "CameraFacade";
    readonly "194": "CameraIfruit";
    readonly "197": "Yoga";
    readonly "198": "Taxi";
    readonly "2": "PolicePed";
    readonly "205": "Shrink";
    readonly "206": "Epsilon";
    readonly "207": "FinancierStrandGrey";
    readonly "208": "TrevorFamilyGrey";
    readonly "209": "TrevorFamilyRed";
    readonly "210": "FranklinFamilyGrey";
    readonly "211": "FranklinFamilyBlue";
    readonly "212": "FranklinA";
    readonly "213": "FranklinB";
    readonly "214": "FranklinC";
    readonly "225": "GangVehicle";
    readonly "226": "GangVehicleBikers";
    readonly "227": "GangVehicleCops";
    readonly "228": "GangVehicleVagos";
    readonly "229": "Guncar";
    readonly "230": "DrivingBikers";
    readonly "231": "DrivingCops";
    readonly "232": "DrivingVagos";
    readonly "233": "GangCopsHighlight";
    readonly "234": "ShieldBikers";
    readonly "235": "ShieldCops";
    readonly "236": "ShieldVagos";
    readonly "237": "CustodyBikers";
    readonly "238": "CustodyVagos";
    readonly "251": "ArmsDealingAir";
    readonly "252": "PlayerStateArrested";
    readonly "253": "PlayerStateCustody";
    readonly "254": "PlayerStateDriving";
    readonly "255": "PlayerStateKeyholder";
    readonly "256": "PlayerStatePartner";
    readonly "262": "Ztype";
    readonly "263": "Stinger";
    readonly "264": "Packer";
    readonly "265": "Monroe";
    readonly "266": "Fairground";
    readonly "267": "Property";
    readonly "268": "GangHighlight";
    readonly "269": "Altruist";
    readonly "27": "MPCrew";
    readonly "270": "AI";
    readonly "271": "OnMission";
    readonly "272": "CashPickup";
    readonly "273": "Chop";
    readonly "274": "Dead";
    readonly "275": "TerritoryLocked";
    readonly "276": "CashLost";
    readonly "277": "CashVagos";
    readonly "278": "CashCops";
    readonly "279": "Hooker";
    readonly "28": "MPFriendlies";
    readonly "280": "Friend";
    readonly "281": "Mission2to4";
    readonly "282": "Mission2to8";
    readonly "283": "Mission2to12";
    readonly "284": "Mission2to16";
    readonly "285": "CustodyDropOff";
    readonly "286": "OnMissionCops";
    readonly "287": "OnMissionLost";
    readonly "288": "OnMissionVagos";
    readonly "289": "CriminalCarStealCops";
    readonly "290": "CriminalCarStealBikers";
    readonly "291": "CriminalCarStealVagos";
    readonly "292": "BandStrand";
    readonly "293": "SimeonFamily";
    readonly "294": "Mission1";
    readonly "295": "Mission2";
    readonly "296": "FriendDarts";
    readonly "297": "FriendComedyClub";
    readonly "298": "FriendCinema";
    readonly "299": "FriendTennis";
    readonly "3": "WantedRadius";
    readonly "300": "FriendStripClub";
    readonly "301": "FriendLiveMusic";
    readonly "302": "FriendGolf";
    readonly "303": "BountyHit";
    readonly "304": "UgcMission";
    readonly "305": "Horde";
    readonly "306": "CrateDrop";
    readonly "307": "PlaneDrop";
    readonly "308": "Sub";
    readonly "309": "Race";
    readonly "310": "Deathmatch";
    readonly "311": "ArmWrestling";
    readonly "312": "Mission1to2";
    readonly "313": "ShootingRangeGunShop";
    readonly "314": "RaceAir";
    readonly "315": "RaceLand";
    readonly "316": "RaceSea";
    readonly "317": "Tow";
    readonly "318": "Garbage";
    readonly "319": "Drill";
    readonly "320": "Spikes";
    readonly "321": "Firetruck";
    readonly "322": "Minigun2";
    readonly "323": "Bugstar";
    readonly "324": "Submarine";
    readonly "325": "Chinook";
    readonly "326": "GetawayCar";
    readonly "327": "MissionBikers1";
    readonly "328": "MissionBikers1to2";
    readonly "329": "MissionBikers2";
    readonly "330": "MissionBikers2to4";
    readonly "331": "MissionBikers2to8";
    readonly "332": "MissionBikers2to12";
    readonly "333": "MissionBikers2to16";
    readonly "334": "MissionCops1";
    readonly "335": "MissionCops1to2";
    readonly "336": "MissionCops2";
    readonly "337": "MissionCops2to4";
    readonly "338": "MissionCops2to8";
    readonly "339": "MissionCops2to12";
    readonly "340": "MissionCops2to16";
    readonly "341": "MissionVagos1";
    readonly "342": "MissionVagos1to2";
    readonly "343": "MissionVagos2";
    readonly "344": "MissionVagos2to4";
    readonly "345": "MissionVagos2to8";
    readonly "346": "MissionVagos2to12";
    readonly "347": "MissionVagos2to16";
    readonly "348": "GangBike";
    readonly "349": "GasGrenade";
    readonly "350": "PropertyForSale";
    readonly "351": "GangAttackPackage";
    readonly "352": "MartinMadrazzo";
    readonly "353": "EnemyHeliSpin";
    readonly "354": "Boost";
    readonly "355": "Devin";
    readonly "356": "Dock";
    readonly "357": "Garage";
    readonly "358": "GolfFlag";
    readonly "359": "Hangar";
    readonly "36": "CableCar";
    readonly "360": "Helipad";
    readonly "361": "JerryCan";
    readonly "362": "Mask";
    readonly "363": "HeistPrep";
    readonly "364": "Incapacitated";
    readonly "365": "SpawnPointPickup";
    readonly "366": "Boilersuit";
    readonly "367": "Completed";
    readonly "368": "Rockets";
    readonly "369": "GarageForSale";
    readonly "37": "Activities";
    readonly "370": "HelipadForSale";
    readonly "371": "DockForSale";
    readonly "372": "HangarForSale";
    readonly "373": "Placeholder6";
    readonly "374": "Business";
    readonly "375": "BusinessForSale";
    readonly "376": "RaceBike";
    readonly "377": "Parachute";
    readonly "378": "TeamDeathmatch";
    readonly "379": "RaceFoot";
    readonly "38": "Raceflag";
    readonly "380": "VehicleDeathmatch";
    readonly "381": "Barry";
    readonly "382": "Dom";
    readonly "383": "Maryann";
    readonly "384": "Cletus";
    readonly "385": "Josh";
    readonly "386": "Minute";
    readonly "387": "Omega";
    readonly "388": "Tonya";
    readonly "389": "Paparazzo";
    readonly "390": "Aim";
    readonly "391": "CrateDropBackground";
    readonly "392": "GreenAndNetPlayer1";
    readonly "393": "GreenAndNetPlayer2";
    readonly "394": "GreenAndNetPlayer3";
    readonly "395": "GreenAndFriendly";
    readonly "396": "NetPlayer1AndNetPlayer2";
    readonly "397": "NetPlayer1AndNetPlayer3";
    readonly "398": "Creator";
    readonly "399": "CreatorDirection";
    readonly "4": "Area";
    readonly "40": "Safehouse";
    readonly "400": "Abigail";
    readonly "401": "Blimp";
    readonly "402": "Repair";
    readonly "403": "Testosterone";
    readonly "404": "Dinghy";
    readonly "405": "Fanatic";
    readonly "407": "InfoIcon";
    readonly "408": "CaptureTheFlag";
    readonly "409": "LastTeamStanding";
    readonly "41": "Police";
    readonly "410": "Boat";
    readonly "411": "CaptureTheFlagBase";
    readonly "413": "CaptureTheFlagOutline";
    readonly "414": "CaptureTheFlagBaseNoBag";
    readonly "415": "WeaponJerrycan";
    readonly "416": "Rp";
    readonly "417": "LevelInside";
    readonly "418": "BountyHitInside";
    readonly "419": "CaptureTheUSAFlag";
    readonly "42": "PoliceChase";
    readonly "420": "CaptureTheUSAFlagOutline";
    readonly "421": "Tank";
    readonly "422": "PlayerHeli";
    readonly "423": "PlayerPlane";
    readonly "424": "PlayerJet";
    readonly "425": "CentreStroke";
    readonly "426": "PlayerGunCar";
    readonly "427": "PlayerBoat";
    readonly "428": "MPHeist";
    readonly "429": "Temp1";
    readonly "43": "PoliceHeli";
    readonly "430": "Temp2";
    readonly "431": "Temp3";
    readonly "432": "Temp4";
    readonly "433": "Temp5";
    readonly "434": "Temp6";
    readonly "435": "RaceStunt";
    readonly "436": "HotProperty";
    readonly "437": "UrbanWarfareVersus";
    readonly "438": "KingOfTheCastle";
    readonly "439": "PlayerKing";
    readonly "44": "BombA";
    readonly "440": "DeadDrop";
    readonly "441": "PennedIn";
    readonly "442": "Beast";
    readonly "443": "EdgePointer";
    readonly "444": "EdgeCrossTheLine";
    readonly "445": "MPLamar";
    readonly "446": "Bennys";
    readonly "447": "CornerNumber1";
    readonly "448": "CornerNumber2";
    readonly "449": "CornerNumber3";
    readonly "450": "CornerNumber4";
    readonly "451": "CornerNumber5";
    readonly "452": "CornerNumber6";
    readonly "453": "CornerNumber7";
    readonly "454": "CornerNumber8";
    readonly "455": "Yacht";
    readonly "456": "FindersKeepers";
    readonly "457": "AssaultPackage";
    readonly "458": "HuntTheBoss";
    readonly "459": "Sightseer";
    readonly "460": "TurretedLimo";
    readonly "461": "BellyOfTheBeast";
    readonly "462": "YachtLocation";
    readonly "463": "PickupBeast";
    readonly "464": "PickupZoned";
    readonly "465": "PickupRandom";
    readonly "466": "PickupSlowTime";
    readonly "467": "PickupSwap";
    readonly "468": "PickupThermal";
    readonly "469": "PickupWeed";
    readonly "47": "Snitch";
    readonly "470": "WeaponRailgun";
    readonly "471": "Seashark";
    readonly "472": "PickupHidden";
    readonly "473": "Warehouse";
    readonly "474": "WarehouseForSale";
    readonly "475": "Office";
    readonly "476": "OfficeForSale";
    readonly "477": "Truck";
    readonly "478": "Contraband";
    readonly "479": "Trailer";
    readonly "48": "PlanningLocations";
    readonly "480": "VIP";
    readonly "481": "Cargobob";
    readonly "482": "AreaOutline";
    readonly "483": "PickupAccelerator";
    readonly "484": "PickupGhost";
    readonly "485": "PickupDetonator";
    readonly "486": "PickupBomb";
    readonly "487": "PickupArmoured";
    readonly "488": "Stunt";
    readonly "489": "WeaponLives";
    readonly "490": "StuntPremium";
    readonly "491": "Adversary";
    readonly "492": "BikerClubhouse";
    readonly "493": "BikerCagedIn";
    readonly "494": "BikerTurfWar";
    readonly "495": "BikerJoust";
    readonly "496": "ProductionWeed";
    readonly "497": "ProductionCrack";
    readonly "498": "ProductionFakeId";
    readonly "499": "ProductionMeth";
    readonly "5": "Centre";
    readonly "50": "CriminalCarsteal";
    readonly "500": "ProductionMoney";
    readonly "501": "Package";
    readonly "502": "Capture1";
    readonly "503": "Capture2";
    readonly "504": "Capture3";
    readonly "505": "Capture4";
    readonly "506": "Capture5";
    readonly "507": "Capture6";
    readonly "508": "Capture7";
    readonly "509": "Capture8";
    readonly "51": "CriminalDrugs";
    readonly "510": "Capture9";
    readonly "511": "Capture10";
    readonly "512": "Quad";
    readonly "513": "Bus";
    readonly "514": "DrugsPackage";
    readonly "515": "PickupJump";
    readonly "516": "Adversary4";
    readonly "517": "Adversary8";
    readonly "518": "Adversary10";
    readonly "519": "Adversary12";
    readonly "52": "CriminalHoldups";
    readonly "520": "Adversary16";
    readonly "521": "Laptop";
    readonly "522": "PickupDeadline";
    readonly "523": "SportsCar";
    readonly "524": "WarehouseVehicle";
    readonly "525": "RegPapers";
    readonly "526": "PoliceStationDropoff";
    readonly "527": "Junkyard";
    readonly "528": "ExVech1";
    readonly "529": "ExVech2";
    readonly "530": "ExVech3";
    readonly "531": "ExVech4";
    readonly "532": "ExVech5";
    readonly "533": "ExVech6";
    readonly "534": "ExVech7";
    readonly "535": "TargetA";
    readonly "536": "TargetB";
    readonly "537": "TargetC";
    readonly "538": "TargetD";
    readonly "539": "TargetE";
    readonly "54": "CriminalPlayer";
    readonly "540": "TargetF";
    readonly "541": "TargetG";
    readonly "542": "TargetH";
    readonly "543": "Juggernaut";
    readonly "544": "PickupRepair";
    readonly "545": "SteeringWheel";
    readonly "546": "Trophy";
    readonly "547": "PickupRocketBoost";
    readonly "548": "PickupHomingRocket";
    readonly "549": "PickupMachinegun";
    readonly "550": "PickupParachute";
    readonly "551": "PickupTime5";
    readonly "552": "PickupTime10";
    readonly "553": "PickupTime15";
    readonly "554": "PickupTime20";
    readonly "555": "PickupTime30";
    readonly "556": "Supplies";
    readonly "557": "PropertyBunker";
    readonly "558": "GrWvm1";
    readonly "559": "GrWvm2";
    readonly "56": "CopPatrol";
    readonly "560": "GrWvm3";
    readonly "561": "GrWvm4";
    readonly "562": "GrWvm5";
    readonly "563": "GrWvm6";
    readonly "564": "GrCovertOps";
    readonly "565": "AdversaryBunker";
    readonly "566": "GrMocUpgrade";
    readonly "567": "GrWUpgrade";
    readonly "568": "SmCargo";
    readonly "569": "SmHangar";
    readonly "57": "CopPlayer";
    readonly "570": "TfCheckpoint";
    readonly "571": "RaceTf";
    readonly "572": "SmWp1";
    readonly "573": "SmWp2";
    readonly "574": "SmWp3";
    readonly "575": "SmWp4";
    readonly "576": "SmWp5";
    readonly "577": "SmWp6";
    readonly "578": "SmWp7";
    readonly "579": "SmWp8";
    readonly "58": "CriminalWanted";
    readonly "580": "SmWp9";
    readonly "581": "SmWp10";
    readonly "582": "SmWp11";
    readonly "583": "SmWp12";
    readonly "584": "SmWp13";
    readonly "585": "SmWp14";
    readonly "586": "NhpBag";
    readonly "587": "NhpChest";
    readonly "588": "NhpOrbit";
    readonly "589": "NhpVeh1";
    readonly "59": "Heist";
    readonly "590": "NhpBase";
    readonly "591": "NhpOverlay";
    readonly "592": "NhpTurret";
    readonly "593": "NhpMgFirewall";
    readonly "594": "NhpMgNode";
    readonly "595": "NhpWp1";
    readonly "596": "NhpWp2";
    readonly "597": "NhpWp3";
    readonly "598": "NhpWp4";
    readonly "599": "NhpWp5";
    readonly "6": "North";
    readonly "60": "PoliceStation";
    readonly "600": "NhpWp6";
    readonly "601": "NhpWp7";
    readonly "602": "NhpWp8";
    readonly "603": "NhpWp9";
    readonly "604": "NhpCCTV";
    readonly "605": "NhpStarterpack";
    readonly "606": "NhpTurretConsole";
    readonly "607": "NhpMgMirRotate";
    readonly "608": "NhpMgMirStatic";
    readonly "609": "NhpMgProxy";
    readonly "61": "Hospital";
    readonly "610": "AcsrRaceTarget";
    readonly "611": "AcsrRaceHotring";
    readonly "612": "AcsrWp1";
    readonly "613": "AcsrWp2";
    readonly "614": "BatClubProperty";
    readonly "615": "BatCargo";
    readonly "616": "BatTruck";
    readonly "617": "BatHackJewel";
    readonly "618": "BatHackGold";
    readonly "619": "BatKeypad";
    readonly "62": "AssassinsMark";
    readonly "620": "BatHackTarget";
    readonly "621": "PickupDtbHealth";
    readonly "622": "PickupDtbBlastIncrease";
    readonly "623": "PickupDtbBlastDecrease";
    readonly "624": "PickupDtbBombIncrease";
    readonly "625": "PickupDtbBombDecrease";
    readonly "626": "BatRivalClub";
    readonly "627": "BatDrone";
    readonly "628": "BatCashReg";
    readonly "629": "CCTV";
    readonly "63": "Elevator";
    readonly "630": "BatAssassinate";
    readonly "631": "BatPbus";
    readonly "632": "BatWp1";
    readonly "633": "BatWp2";
    readonly "634": "BatWp3";
    readonly "635": "BatWp4";
    readonly "636": "BatWp5";
    readonly "637": "BatWp6";
    readonly "638": "Blimp2";
    readonly "639": "Oppressor2";
    readonly "64": "Helicopter";
    readonly "640": "BatWp7";
    readonly "641": "ArenaSeries";
    readonly "642": "ArenaPremium";
    readonly "643": "ArenaWorkshop";
    readonly "644": "RaceWars";
    readonly "645": "ArenaTurret";
    readonly "646": "ArenaRCCar";
    readonly "647": "ArenaRCWorkshop";
    readonly "648": "ArenaTrapFire";
    readonly "649": "ArenaTrapFlip";
    readonly "650": "ArenaTrapSea";
    readonly "651": "ArenaTrapTurn";
    readonly "652": "ArenaTrapPit";
    readonly "653": "ArenaTrapMine";
    readonly "654": "ArenaTrapBomb";
    readonly "655": "ArenaTrapWall";
    readonly "656": "ArenaTrapBrd";
    readonly "657": "ArenaTrapSbrd";
    readonly "658": "ArenaBruiser";
    readonly "659": "ArenaBrutus";
    readonly "66": "RandomCharacter";
    readonly "660": "ArenaCerberus";
    readonly "661": "ArenaDeathbike";
    readonly "662": "ArenaDominator";
    readonly "663": "ArenaImpaler";
    readonly "664": "ArenaImperator";
    readonly "665": "ArenaIssi";
    readonly "666": "ArenaSasquatch";
    readonly "667": "ArenaScarab";
    readonly "668": "ArenaSlamvan";
    readonly "669": "ArenaZr";
    readonly "67": "SecurityVan";
    readonly "670": "AP";
    readonly "671": "ComicStore";
    readonly "672": "CopCar";
    readonly "673": "RCTimeTrials";
    readonly "674": "KingOfTheHill";
    readonly "675": "KingOfTheHillTeams";
    readonly "676": "Rucksack";
    readonly "677": "ShippingContainer";
    readonly "678": "Agatha";
    readonly "679": "Casino";
    readonly "68": "TowTruck";
    readonly "680": "CasinoTableGames";
    readonly "681": "CasinoWheel";
    readonly "682": "CasinoConcierge";
    readonly "683": "CasinoChips";
    readonly "684": "CasinoHorseRacing";
    readonly "685": "AdversaryFeatured";
    readonly "686": "Roulette1";
    readonly "687": "Roulette2";
    readonly "688": "Roulette3";
    readonly "689": "Roulette4";
    readonly "690": "Roulette5";
    readonly "691": "Roulette6";
    readonly "692": "Roulette7";
    readonly "693": "Roulette8";
    readonly "694": "Roulette9";
    readonly "695": "Roulette10";
    readonly "696": "Roulette11";
    readonly "697": "Roulette12";
    readonly "698": "Roulette13";
    readonly "699": "Roulette14";
    readonly "7": "Waypoint";
    readonly "70": "IllegalParking";
    readonly "700": "Roulette15";
    readonly "701": "Roulette16";
    readonly "702": "Roulette17";
    readonly "703": "Roulette18";
    readonly "704": "Roulette19";
    readonly "705": "Roulette20";
    readonly "706": "Roulette21";
    readonly "707": "Roulette22";
    readonly "708": "Roulette23";
    readonly "709": "Roulette24";
    readonly "71": "Barber";
    readonly "710": "Roulette25";
    readonly "711": "Roulette26";
    readonly "712": "Roulette27";
    readonly "713": "Roulette28";
    readonly "714": "Roulette29";
    readonly "715": "Roulette30";
    readonly "716": "Roulette31";
    readonly "717": "Roulette32";
    readonly "718": "Roulette33";
    readonly "719": "Roulette34";
    readonly "72": "CarModShop";
    readonly "720": "Roulette35";
    readonly "721": "Roulette36";
    readonly "722": "Roulette0";
    readonly "723": "Roulette00";
    readonly "724": "Limo";
    readonly "725": "WeaponAlien";
    readonly "726": "RaceOpenWheel";
    readonly "727": "Rappel";
    readonly "728": "SwapCar";
    readonly "729": "ScubaGear";
    readonly "73": "ClothesStore";
    readonly "730": "Cpanel1";
    readonly "731": "Cpanel2";
    readonly "732": "Cpanel3";
    readonly "733": "Cpanel4";
    readonly "734": "SnowTruck";
    readonly "735": "Buggy1";
    readonly "736": "Buggy2";
    readonly "737": "Zhaba";
    readonly "738": "Gerald";
    readonly "739": "Ron";
    readonly "740": "Arcade";
    readonly "741": "DroneControls";
    readonly "742": "RCTank";
    readonly "743": "Stairs";
    readonly "744": "Camera2";
    readonly "745": "Winky";
    readonly "746": "MiniSub";
    readonly "747": "KartRetro";
    readonly "748": "KartModern";
    readonly "749": "MilitaryQuad";
    readonly "75": "Tattoo";
    readonly "750": "MilitaryTruck";
    readonly "751": "ShipWheel";
    readonly "752": "UFO";
    readonly "753": "Seasparrow2";
    readonly "754": "Dinghy2";
    readonly "755": "PatrolBoat";
    readonly "756": "RetroSportsCar";
    readonly "757": "Squadee";
    readonly "758": "FoldingWingJet";
    readonly "759": "Valkyrie2";
    readonly "76": "ArmenianFamily";
    readonly "760": "Sub2";
    readonly "761": "BoltCutters";
    readonly "762": "RappelGear";
    readonly "763": "KeyCard";
    readonly "764": "Password";
    readonly "765": "IslandHeistPrep";
    readonly "766": "IslandParty";
    readonly "767": "ControlTower";
    readonly "768": "UnderwaterGate";
    readonly "769": "PowerSwitch";
    readonly "77": "LesterFamily";
    readonly "770": "CompoundGate";
    readonly "771": "RappelPoint";
    readonly "772": "KeyPad";
    readonly "773": "SubControls";
    readonly "774": "SubPeriscope";
    readonly "775": "SubMissile";
    readonly "776": "Painting";
    readonly "777": "CarMeet";
    readonly "778": "CarTestArea";
    readonly "779": "AutoShopProperty";
    readonly "78": "MichaelFamily";
    readonly "780": "DocksExport";
    readonly "781": "PrizeCar";
    readonly "782": "TestCar";
    readonly "783": "CarRobberyBoard";
    readonly "784": "CarRobberyPrep";
    readonly "785": "StreetRaceSeries";
    readonly "786": "PursuitSeries";
    readonly "787": "CarMeetOrganiser";
    readonly "788": "SecuroServ";
    readonly "789": "BountyCollectibles";
    readonly "79": "TrevorFamily";
    readonly "790": "MovieCollectibles";
    readonly "791": "TrailerRamp";
    readonly "792": "RaceOrganiser";
    readonly "793": "ChalkboardList";
    readonly "794": "ExportVehicle";
    readonly "795": "Train";
    readonly "796": "HeistDiamond";
    readonly "797": "HeistDoomsday";
    readonly "798": "HeistIsland";
    readonly "799": "Slamvan2";
    readonly "8": "Radius";
    readonly "80": "JewelryHeist";
    readonly "800": "Crusader";
    readonly "801": "ConstructionOutfit";
    readonly "802": "OverlayJammed";
    readonly "803": "HeistIslandUnavailable";
    readonly "804": "HeistDiamondUnavailable";
    readonly "805": "HeistDoomsdayUnavailable";
    readonly "806": "Placeholder7";
    readonly "807": "Placeholder8";
    readonly "808": "Placeholder9";
    readonly "809": "FeaturedSeries";
    readonly "810": "VehicleForSale";
    readonly "811": "VanKeys";
    readonly "812": "SuvService";
    readonly "813": "SecurityContract";
    readonly "814": "Safe";
    readonly "815": "PedR";
    readonly "816": "PedE";
    readonly "817": "Payphone";
    readonly "818": "Patriot3";
    readonly "819": "MusicStudio";
    readonly "82": "DragRaceFinish";
    readonly "820": "Jubilee";
    readonly "821": "Granger2";
    readonly "822": "ExplosiveCharge";
    readonly "823": "Deity";
    readonly "824": "DChampion";
    readonly "825": "Buffalo4";
    readonly "826": "Agency";
    readonly "84": "Rampage";
    readonly "85": "VinewoodTours";
    readonly "86": "LamarFamily";
    readonly "88": "FranklinFamily";
    readonly "89": "ChineseStrand";
    readonly "9": "RadiusOutline";
    readonly "90": "FlightSchool";
    readonly "91": "EyeSky";
    readonly "92": "AirHockey";
    readonly "93": "Bar";
    readonly "94": "BaseJump";
    readonly "95": "Basketball";
    readonly "96": "BiolabHeist";
    readonly "99": "CabaretClub";
    readonly Abigail: 400;
    readonly AcsrRaceHotring: 611;
    readonly AcsrRaceTarget: 610;
    readonly AcsrWp1: 612;
    readonly AcsrWp2: 613;
    readonly Activities: 37;
    readonly Adversary: 491;
    readonly Adversary10: 518;
    readonly Adversary12: 519;
    readonly Adversary16: 520;
    readonly Adversary4: 516;
    readonly Adversary8: 517;
    readonly AdversaryBunker: 565;
    readonly AdversaryFeatured: 685;
    readonly Agatha: 678;
    readonly Agency: 826;
    readonly AI: 270;
    readonly Aim: 390;
    readonly AirHockey: 92;
    readonly Airport: 138;
    readonly Altruist: 269;
    readonly AP: 670;
    readonly Arcade: 740;
    readonly Area: 4;
    readonly AreaOutline: 482;
    readonly ArenaBruiser: 658;
    readonly ArenaBrutus: 659;
    readonly ArenaCerberus: 660;
    readonly ArenaDeathbike: 661;
    readonly ArenaDominator: 662;
    readonly ArenaImpaler: 663;
    readonly ArenaImperator: 664;
    readonly ArenaIssi: 665;
    readonly ArenaPremium: 642;
    readonly ArenaRCCar: 646;
    readonly ArenaRCWorkshop: 647;
    readonly ArenaSasquatch: 666;
    readonly ArenaScarab: 667;
    readonly ArenaSeries: 641;
    readonly ArenaSlamvan: 668;
    readonly ArenaTrapBomb: 654;
    readonly ArenaTrapBrd: 656;
    readonly ArenaTrapFire: 648;
    readonly ArenaTrapFlip: 649;
    readonly ArenaTrapMine: 653;
    readonly ArenaTrapPit: 652;
    readonly ArenaTrapSbrd: 657;
    readonly ArenaTrapSea: 650;
    readonly ArenaTrapTurn: 651;
    readonly ArenaTrapWall: 655;
    readonly ArenaTurret: 645;
    readonly ArenaWorkshop: 643;
    readonly ArenaZr: 669;
    readonly ArmenianFamily: 76;
    readonly ArmsDealing: 147;
    readonly ArmsDealingAir: 251;
    readonly ArmWrestling: 311;
    readonly AssassinsMark: 62;
    readonly AssaultPackage: 457;
    readonly AutoShopProperty: 779;
    readonly BandStrand: 292;
    readonly Bar: 93;
    readonly Barber: 71;
    readonly Barry: 381;
    readonly BaseJump: 94;
    readonly Basketball: 95;
    readonly BatAssassinate: 630;
    readonly BatCargo: 615;
    readonly BatCashReg: 628;
    readonly BatClubProperty: 614;
    readonly BatDrone: 627;
    readonly BatHackGold: 618;
    readonly BatHackJewel: 617;
    readonly BatHackTarget: 620;
    readonly BatKeypad: 619;
    readonly BatPbus: 631;
    readonly BatRivalClub: 626;
    readonly BatTruck: 616;
    readonly BatWp1: 632;
    readonly BatWp2: 633;
    readonly BatWp3: 634;
    readonly BatWp4: 635;
    readonly BatWp5: 636;
    readonly BatWp6: 637;
    readonly BatWp7: 640;
    readonly Beast: 442;
    readonly BellyOfTheBeast: 461;
    readonly Bennys: 446;
    readonly BikerCagedIn: 493;
    readonly BikerClubhouse: 492;
    readonly BikerJoust: 495;
    readonly BikerTurfWar: 494;
    readonly BiolabHeist: 96;
    readonly Blimp: 401;
    readonly Blimp2: 638;
    readonly Boat: 410;
    readonly Boilersuit: 366;
    readonly BoltCutters: 761;
    readonly BombA: 44;
    readonly Boost: 354;
    readonly BountyCollectibles: 789;
    readonly BountyHit: 303;
    readonly BountyHitInside: 418;
    readonly Buffalo4: 825;
    readonly Buggy1: 735;
    readonly Buggy2: 736;
    readonly Bugstar: 323;
    readonly Bus: 513;
    readonly Business: 374;
    readonly BusinessForSale: 375;
    readonly CabaretClub: 99;
    readonly CableCar: 36;
    readonly Camera: 184;
    readonly Camera2: 744;
    readonly CameraBadger: 192;
    readonly CameraFacade: 193;
    readonly CameraIfruit: 194;
    readonly Capture1: 502;
    readonly Capture10: 511;
    readonly Capture2: 503;
    readonly Capture3: 504;
    readonly Capture4: 505;
    readonly Capture5: 506;
    readonly Capture6: 507;
    readonly Capture7: 508;
    readonly Capture8: 509;
    readonly Capture9: 510;
    readonly CaptureTheFlag: 408;
    readonly CaptureTheFlagBase: 411;
    readonly CaptureTheFlagBaseNoBag: 414;
    readonly CaptureTheFlagOutline: 413;
    readonly CaptureTheUSAFlag: 419;
    readonly CaptureTheUSAFlagOutline: 420;
    readonly Cargobob: 481;
    readonly CarMeet: 777;
    readonly CarMeetOrganiser: 787;
    readonly CarModShop: 72;
    readonly CarRobberyBoard: 783;
    readonly CarRobberyPrep: 784;
    readonly CarTestArea: 778;
    readonly CarWash: 100;
    readonly CashCops: 278;
    readonly CashLost: 276;
    readonly CashPickup: 272;
    readonly CashVagos: 277;
    readonly Casino: 679;
    readonly CasinoChips: 683;
    readonly CasinoConcierge: 682;
    readonly CasinoHorseRacing: 684;
    readonly CasinoTableGames: 680;
    readonly CasinoWheel: 681;
    readonly CCTV: 629;
    readonly CelebrityTheft: 149;
    readonly Centre: 5;
    readonly CentreRed: 185;
    readonly CentreStroke: 425;
    readonly ChalkboardList: 793;
    readonly ChineseStrand: 89;
    readonly Chinook: 325;
    readonly Chop: 273;
    readonly Cinema: 135;
    readonly Cletus: 384;
    readonly ClothesStore: 73;
    readonly ComedyClub: 102;
    readonly ComicStore: 671;
    readonly Completed: 367;
    readonly CompoundGate: 770;
    readonly ConstructionOutfit: 801;
    readonly Contraband: 478;
    readonly ControlTower: 767;
    readonly CopCar: 672;
    readonly CopPatrol: 56;
    readonly CopPlayer: 57;
    readonly CornerNumber1: 447;
    readonly CornerNumber2: 448;
    readonly CornerNumber3: 449;
    readonly CornerNumber4: 450;
    readonly CornerNumber5: 451;
    readonly CornerNumber6: 452;
    readonly CornerNumber7: 453;
    readonly CornerNumber8: 454;
    readonly Cpanel1: 730;
    readonly Cpanel2: 731;
    readonly Cpanel3: 732;
    readonly Cpanel4: 733;
    readonly CrateDrop: 306;
    readonly CrateDropBackground: 391;
    readonly Creator: 398;
    readonly CreatorDirection: 399;
    readonly CriminalCarsteal: 50;
    readonly CriminalCarStealBikers: 290;
    readonly CriminalCarStealCops: 289;
    readonly CriminalCarStealVagos: 291;
    readonly CriminalCuffKeys: 134;
    readonly CriminalDrugs: 51;
    readonly CriminalHoldups: 52;
    readonly CriminalPlayer: 54;
    readonly CriminalSavedVehicle: 139;
    readonly CriminalWanted: 58;
    readonly Crusader: 800;
    readonly CustodyBikers: 237;
    readonly CustodyDropOff: 285;
    readonly CustodyVagos: 238;
    readonly Darts: 103;
    readonly DChampion: 824;
    readonly Dead: 274;
    readonly DeadDrop: 440;
    readonly Deathmatch: 310;
    readonly Deity: 823;
    readonly Devin: 355;
    readonly Dinghy: 404;
    readonly Dinghy2: 754;
    readonly Dock: 356;
    readonly DockForSale: 371;
    readonly DocksExport: 780;
    readonly DocksHeist: 104;
    readonly Dom: 382;
    readonly DragRaceFinish: 82;
    readonly Drill: 319;
    readonly DrivingBikers: 230;
    readonly DrivingCops: 231;
    readonly DrivingVagos: 232;
    readonly DroneControls: 741;
    readonly DrugsPackage: 514;
    readonly EdgeCrossTheLine: 444;
    readonly EdgePointer: 443;
    readonly Elevator: 63;
    readonly EnemyHeliSpin: 353;
    readonly Epsilon: 206;
    readonly ExplosiveCharge: 822;
    readonly ExportVehicle: 794;
    readonly ExVech1: 528;
    readonly ExVech2: 529;
    readonly ExVech3: 530;
    readonly ExVech4: 531;
    readonly ExVech5: 532;
    readonly ExVech6: 533;
    readonly ExVech7: 534;
    readonly EyeSky: 91;
    readonly Fairground: 266;
    readonly Fanatic: 405;
    readonly FbiHeist: 105;
    readonly FbiOfficersStrand: 106;
    readonly FeaturedSeries: 809;
    readonly FinaleBankHeist: 107;
    readonly FinancierStrand: 108;
    readonly FinancierStrandGrey: 207;
    readonly FindersKeepers: 456;
    readonly Firetruck: 321;
    readonly FlightSchool: 90;
    readonly FoldingWingJet: 758;
    readonly FranklinA: 212;
    readonly FranklinB: 213;
    readonly FranklinC: 214;
    readonly FranklinFamily: 88;
    readonly FranklinFamilyBlue: 211;
    readonly FranklinFamilyGrey: 210;
    readonly Friend: 280;
    readonly FriendCinema: 298;
    readonly FriendComedyClub: 297;
    readonly FriendDarts: 296;
    readonly FriendGolf: 302;
    readonly FriendLiveMusic: 301;
    readonly FriendStripClub: 300;
    readonly FriendTennis: 299;
    readonly GangAttackPackage: 351;
    readonly GangBike: 348;
    readonly GangBikers: 130;
    readonly GangBikersHighlight: 178;
    readonly GangCops: 128;
    readonly GangCopsHighlight: 233;
    readonly GangCopsPartner: 171;
    readonly GangHighlight: 268;
    readonly GangMexicans: 129;
    readonly GangMexicansHighlight: 177;
    readonly GangVehicle: 225;
    readonly GangVehicleBikers: 226;
    readonly GangVehicleCops: 227;
    readonly GangVehicleVagos: 228;
    readonly Garage: 357;
    readonly GarageForSale: 369;
    readonly Garbage: 318;
    readonly GasGrenade: 349;
    readonly Gerald: 738;
    readonly GetawayCar: 326;
    readonly Golf: 109;
    readonly GolfFlag: 358;
    readonly Granger2: 821;
    readonly GrCovertOps: 564;
    readonly GreenAndFriendly: 395;
    readonly GreenAndNetPlayer1: 392;
    readonly GreenAndNetPlayer2: 393;
    readonly GreenAndNetPlayer3: 394;
    readonly GrMocUpgrade: 566;
    readonly GrWUpgrade: 567;
    readonly GrWvm1: 558;
    readonly GrWvm2: 559;
    readonly GrWvm3: 560;
    readonly GrWvm4: 561;
    readonly GrWvm5: 562;
    readonly GrWvm6: 563;
    readonly Guncar: 229;
    readonly GunShop: 110;
    readonly HandcuffKeysBikers: 186;
    readonly HandcuffKeysVagos: 187;
    readonly HandcuffsClosedBikers: 188;
    readonly HandcuffsClosedVagos: 189;
    readonly Hangar: 359;
    readonly HangarForSale: 372;
    readonly Heist: 59;
    readonly HeistDiamond: 796;
    readonly HeistDiamondUnavailable: 804;
    readonly HeistDoomsday: 797;
    readonly HeistDoomsdayUnavailable: 805;
    readonly HeistIsland: 798;
    readonly HeistIslandUnavailable: 803;
    readonly HeistPrep: 363;
    readonly Helicopter: 64;
    readonly Helipad: 360;
    readonly HelipadForSale: 370;
    readonly Higher: 0;
    readonly HigherAI: 12;
    readonly Hooker: 279;
    readonly Horde: 305;
    readonly Hospital: 61;
    readonly HotProperty: 436;
    readonly Hunting: 141;
    readonly HuntTheBoss: 458;
    readonly IllegalParking: 70;
    readonly Incapacitated: 364;
    readonly InfoIcon: 407;
    readonly InternetCafe: 111;
    readonly IslandHeistPrep: 765;
    readonly IslandParty: 766;
    readonly JerryCan: 361;
    readonly JewelryHeist: 80;
    readonly Josh: 385;
    readonly Jubilee: 820;
    readonly Juggernaut: 543;
    readonly Junkyard: 527;
    readonly KartModern: 748;
    readonly KartRetro: 747;
    readonly KeyCard: 763;
    readonly KeyPad: 772;
    readonly KingOfTheCastle: 438;
    readonly KingOfTheHill: 674;
    readonly KingOfTheHillTeams: 675;
    readonly LamarFamily: 86;
    readonly Laptop: 521;
    readonly LastTeamStanding: 409;
    readonly LesterFamily: 77;
    readonly LevelInside: 417;
    readonly Limo: 724;
    readonly Lower: 1;
    readonly LowerAI: 13;
    readonly MartinMadrazzo: 352;
    readonly Maryann: 383;
    readonly Mask: 362;
    readonly MichaelFamily: 78;
    readonly MichaelFamilyExile: 112;
    readonly MichaelTrevorFamily: 124;
    readonly MilitaryQuad: 749;
    readonly MilitaryTruck: 750;
    readonly Minigun2: 322;
    readonly MiniSub: 746;
    readonly Minute: 386;
    readonly Mission1: 294;
    readonly Mission1to2: 312;
    readonly Mission2: 295;
    readonly Mission2to12: 283;
    readonly Mission2to16: 284;
    readonly Mission2to4: 281;
    readonly Mission2to8: 282;
    readonly MissionBikers1: 327;
    readonly MissionBikers1to2: 328;
    readonly MissionBikers2: 329;
    readonly MissionBikers2to12: 332;
    readonly MissionBikers2to16: 333;
    readonly MissionBikers2to4: 330;
    readonly MissionBikers2to8: 331;
    readonly MissionCops1: 334;
    readonly MissionCops1to2: 335;
    readonly MissionCops2: 336;
    readonly MissionCops2to12: 339;
    readonly MissionCops2to16: 340;
    readonly MissionCops2to4: 337;
    readonly MissionCops2to8: 338;
    readonly MissionVagos1: 341;
    readonly MissionVagos1to2: 342;
    readonly MissionVagos2: 343;
    readonly MissionVagos2to12: 346;
    readonly MissionVagos2to16: 347;
    readonly MissionVagos2to4: 344;
    readonly MissionVagos2to8: 345;
    readonly Monroe: 265;
    readonly MovieCollectibles: 790;
    readonly MPCrew: 27;
    readonly MPFriend: 148;
    readonly MPFriendlies: 28;
    readonly MPHeist: 428;
    readonly MPLamar: 445;
    readonly MPNoise: 161;
    readonly MusicStudio: 819;
    readonly MusicVenue: 136;
    readonly NetPlayer1AndNetPlayer2: 396;
    readonly NetPlayer1AndNetPlayer3: 397;
    readonly NhpBag: 586;
    readonly NhpBase: 590;
    readonly NhpCCTV: 604;
    readonly NhpChest: 587;
    readonly NhpMgFirewall: 593;
    readonly NhpMgMirRotate: 607;
    readonly NhpMgMirStatic: 608;
    readonly NhpMgNode: 594;
    readonly NhpMgProxy: 609;
    readonly NhpOrbit: 588;
    readonly NhpOverlay: 591;
    readonly NhpStarterpack: 605;
    readonly NhpTurret: 592;
    readonly NhpTurretConsole: 606;
    readonly NhpVeh1: 589;
    readonly NhpWp1: 595;
    readonly NhpWp2: 596;
    readonly NhpWp3: 597;
    readonly NhpWp4: 598;
    readonly NhpWp5: 599;
    readonly NhpWp6: 600;
    readonly NhpWp7: 601;
    readonly NhpWp8: 602;
    readonly NhpWp9: 603;
    readonly NiceHouseHeist: 113;
    readonly North: 6;
    readonly ObjectiveBlue: 143;
    readonly ObjectiveGreen: 144;
    readonly ObjectiveRed: 145;
    readonly ObjectiveYellow: 146;
    readonly Office: 475;
    readonly OfficeForSale: 476;
    readonly OffRoadRacing: 127;
    readonly Omega: 387;
    readonly OnMission: 271;
    readonly OnMissionCops: 286;
    readonly OnMissionLost: 287;
    readonly OnMissionVagos: 288;
    readonly Oppressor2: 639;
    readonly OverlayJammed: 802;
    readonly Package: 501;
    readonly Packer: 264;
    readonly Painting: 776;
    readonly Paparazzo: 389;
    readonly Parachute: 377;
    readonly Passive: 163;
    readonly Password: 764;
    readonly Patriot3: 818;
    readonly PatrolBoat: 755;
    readonly Payphone: 817;
    readonly PedE: 816;
    readonly PedR: 815;
    readonly PennedIn: 441;
    readonly PickupAccelerator: 483;
    readonly PickupArmoured: 487;
    readonly PickupBeast: 463;
    readonly PickupBomb: 486;
    readonly PickupDeadline: 522;
    readonly PickupDetonator: 485;
    readonly PickupDtbBlastDecrease: 623;
    readonly PickupDtbBlastIncrease: 622;
    readonly PickupDtbBombDecrease: 625;
    readonly PickupDtbBombIncrease: 624;
    readonly PickupDtbHealth: 621;
    readonly PickupGhost: 484;
    readonly PickupHidden: 472;
    readonly PickupHomingRocket: 548;
    readonly PickupJump: 515;
    readonly PickupMachinegun: 549;
    readonly PickupParachute: 550;
    readonly PickupRandom: 465;
    readonly PickupRepair: 544;
    readonly PickupRocketBoost: 547;
    readonly PickupSlowTime: 466;
    readonly PickupSwap: 467;
    readonly PickupThermal: 468;
    readonly PickupTime10: 552;
    readonly PickupTime15: 553;
    readonly PickupTime20: 554;
    readonly PickupTime30: 555;
    readonly PickupTime5: 551;
    readonly PickupWeed: 469;
    readonly PickupZoned: 464;
    readonly Placeholder6: 373;
    readonly Placeholder7: 806;
    readonly Placeholder8: 807;
    readonly Placeholder9: 808;
    readonly PlaneDrop: 307;
    readonly PlanningLocations: 48;
    readonly PlayerBoat: 427;
    readonly PlayerGunCar: 426;
    readonly PlayerHeli: 422;
    readonly PlayerJet: 424;
    readonly PlayerKing: 439;
    readonly PlayerPlane: 423;
    readonly PlayerStateArrested: 252;
    readonly PlayerStateCustody: 253;
    readonly PlayerStateDriving: 254;
    readonly PlayerStateKeyholder: 255;
    readonly PlayerStatePartner: 256;
    readonly PointOfInterest: 162;
    readonly Police: 41;
    readonly PoliceChase: 42;
    readonly PoliceHeli: 43;
    readonly PoliceHeliSpin: 14;
    readonly PolicePed: 2;
    readonly PolicePlaneMove: 15;
    readonly PoliceStation: 60;
    readonly PoliceStationBlue: 137;
    readonly PoliceStationDropoff: 526;
    readonly Pool: 142;
    readonly PowerSwitch: 769;
    readonly PrizeCar: 781;
    readonly ProductionCrack: 497;
    readonly ProductionFakeId: 498;
    readonly ProductionMeth: 499;
    readonly ProductionMoney: 500;
    readonly ProductionWeed: 496;
    readonly Property: 267;
    readonly PropertyBunker: 557;
    readonly PropertyForSale: 350;
    readonly PropertyTakeover: 176;
    readonly PropertyTakeoverBikers: 181;
    readonly PropertyTakeoverCops: 182;
    readonly PropertyTakeoverVagos: 183;
    readonly PursuitSeries: 786;
    readonly Quad: 512;
    readonly Race: 309;
    readonly RaceAir: 314;
    readonly RaceBike: 376;
    readonly Raceflag: 38;
    readonly RaceFoot: 379;
    readonly RaceLand: 315;
    readonly RaceOpenWheel: 726;
    readonly RaceOrganiser: 792;
    readonly RaceSea: 316;
    readonly RaceStunt: 435;
    readonly RaceTf: 571;
    readonly RaceWars: 644;
    readonly Radius: 8;
    readonly RadiusOutline: 9;
    readonly Rampage: 84;
    readonly RandomCharacter: 66;
    readonly RandomFemale: 114;
    readonly RandomMale: 115;
    readonly Rappel: 727;
    readonly RappelGear: 762;
    readonly RappelPoint: 771;
    readonly RCTank: 742;
    readonly RCTimeTrials: 673;
    readonly RegPapers: 525;
    readonly Repair: 402;
    readonly RetroSportsCar: 756;
    readonly Rockets: 368;
    readonly Ron: 739;
    readonly Roulette0: 722;
    readonly Roulette00: 723;
    readonly Roulette1: 686;
    readonly Roulette10: 695;
    readonly Roulette11: 696;
    readonly Roulette12: 697;
    readonly Roulette13: 698;
    readonly Roulette14: 699;
    readonly Roulette15: 700;
    readonly Roulette16: 701;
    readonly Roulette17: 702;
    readonly Roulette18: 703;
    readonly Roulette19: 704;
    readonly Roulette2: 687;
    readonly Roulette20: 705;
    readonly Roulette21: 706;
    readonly Roulette22: 707;
    readonly Roulette23: 708;
    readonly Roulette24: 709;
    readonly Roulette25: 710;
    readonly Roulette26: 711;
    readonly Roulette27: 712;
    readonly Roulette28: 713;
    readonly Roulette29: 714;
    readonly Roulette3: 688;
    readonly Roulette30: 715;
    readonly Roulette31: 716;
    readonly Roulette32: 717;
    readonly Roulette33: 718;
    readonly Roulette34: 719;
    readonly Roulette35: 720;
    readonly Roulette36: 721;
    readonly Roulette4: 689;
    readonly Roulette5: 690;
    readonly Roulette6: 691;
    readonly Roulette7: 692;
    readonly Roulette8: 693;
    readonly Roulette9: 694;
    readonly Rp: 416;
    readonly Rucksack: 676;
    readonly RuralBankHeist: 118;
    readonly Safe: 814;
    readonly Safehouse: 40;
    readonly ScubaGear: 729;
    readonly Seashark: 471;
    readonly Seasparrow2: 753;
    readonly SecurityContract: 813;
    readonly SecurityVan: 67;
    readonly SecuroServ: 788;
    readonly ShieldBikers: 234;
    readonly ShieldCops: 235;
    readonly ShieldVagos: 236;
    readonly ShippingContainer: 677;
    readonly ShipWheel: 751;
    readonly ShootingRange: 119;
    readonly ShootingRangeGunShop: 313;
    readonly Shrink: 205;
    readonly Sightseer: 459;
    readonly SimeonFamily: 293;
    readonly Slamvan2: 799;
    readonly SmCargo: 568;
    readonly SmHangar: 569;
    readonly SmWp1: 572;
    readonly SmWp10: 581;
    readonly SmWp11: 582;
    readonly SmWp12: 583;
    readonly SmWp13: 584;
    readonly SmWp14: 585;
    readonly SmWp2: 573;
    readonly SmWp3: 574;
    readonly SmWp4: 575;
    readonly SmWp5: 576;
    readonly SmWp6: 577;
    readonly SmWp7: 578;
    readonly SmWp8: 579;
    readonly SmWp9: 580;
    readonly Snitch: 47;
    readonly SnitchRed: 133;
    readonly SnowTruck: 734;
    readonly SolomonStrand: 120;
    readonly SpawnPointPickup: 365;
    readonly Spikes: 320;
    readonly SportsCar: 523;
    readonly Squadee: 757;
    readonly Stairs: 743;
    readonly SteeringWheel: 545;
    readonly Stinger: 263;
    readonly StreetRaceSeries: 785;
    readonly StripClub: 121;
    readonly Stunt: 488;
    readonly StuntPremium: 490;
    readonly Sub: 308;
    readonly Sub2: 760;
    readonly SubControls: 773;
    readonly Submarine: 324;
    readonly SubMissile: 775;
    readonly SubPeriscope: 774;
    readonly Supplies: 556;
    readonly SuvService: 812;
    readonly SwapCar: 728;
    readonly Tank: 421;
    readonly TargetA: 535;
    readonly TargetB: 536;
    readonly TargetC: 537;
    readonly TargetD: 538;
    readonly TargetE: 539;
    readonly TargetF: 540;
    readonly TargetG: 541;
    readonly TargetH: 542;
    readonly Tattoo: 75;
    readonly Taxi: 198;
    readonly TeamDeathmatch: 378;
    readonly Temp1: 429;
    readonly Temp2: 430;
    readonly Temp3: 431;
    readonly Temp4: 432;
    readonly Temp5: 433;
    readonly Temp6: 434;
    readonly Tennis: 122;
    readonly TerritoryLocked: 275;
    readonly TestCar: 782;
    readonly Testosterone: 403;
    readonly TfCheckpoint: 570;
    readonly Tonya: 388;
    readonly Tow: 317;
    readonly TowTruck: 68;
    readonly Trailer: 479;
    readonly TrailerRamp: 791;
    readonly Train: 795;
    readonly TrevorFamily: 79;
    readonly TrevorFamilyExile: 123;
    readonly TrevorFamilyGrey: 208;
    readonly TrevorFamilyRed: 209;
    readonly Triathlon: 126;
    readonly TriathlonCycling: 179;
    readonly TriathlonSwimming: 180;
    readonly Trophy: 546;
    readonly Truck: 477;
    readonly TurretedLimo: 460;
    readonly UFO: 752;
    readonly UgcMission: 304;
    readonly UnderwaterGate: 768;
    readonly UrbanWarfareVersus: 437;
    readonly UsingMenu: 164;
    readonly Valkyrie2: 759;
    readonly VanKeys: 811;
    readonly VehicleDeathmatch: 380;
    readonly VehicleForSale: 810;
    readonly VinewoodTours: 85;
    readonly VIP: 480;
    readonly WantedRadius: 3;
    readonly Warehouse: 473;
    readonly WarehouseForSale: 474;
    readonly WarehouseVehicle: 524;
    readonly Waypoint: 7;
    readonly WeaponAlien: 725;
    readonly WeaponArmour: 175;
    readonly WeaponAssaultRifle: 150;
    readonly WeaponBat: 151;
    readonly WeaponGrenade: 152;
    readonly WeaponHealth: 153;
    readonly WeaponHigher: 10;
    readonly WeaponJerrycan: 415;
    readonly WeaponKnife: 154;
    readonly WeaponLives: 489;
    readonly WeaponLower: 11;
    readonly WeaponMinigun: 173;
    readonly WeaponMolotov: 155;
    readonly WeaponPistol: 156;
    readonly WeaponRailgun: 470;
    readonly WeaponRocket: 157;
    readonly WeaponShotgun: 158;
    readonly WeaponSmg: 159;
    readonly WeaponSniper: 160;
    readonly WeedStash: 140;
    readonly Winky: 745;
    readonly Yacht: 455;
    readonly YachtLocation: 462;
    readonly Yoga: 197;
    readonly Zhaba: 737;
    readonly Ztype: 262;
};

export const BlipType: {
    readonly Area: 11;
    readonly Cont: 5;
    readonly Cop: 9;
    readonly Destination: 4;
    readonly Gallery: 12;
    readonly Object: 3;
    readonly Ped: 2;
    readonly Pickup: 8;
    readonly PickupObject: 13;
    readonly PickupUnk: 6;
    readonly Radius: 7;
    readonly Vehicle: 1;
};

export const BodyPart: {
    readonly Chest: 9;
    readonly Head: 20;
    readonly LeftElbow: 13;
    readonly LeftFoot: 3;
    readonly LeftHip: 1;
    readonly LeftLeg: 2;
    readonly LeftShoulder: 11;
    readonly LeftUpperArm: 12;
    readonly LeftWrist: 14;
    readonly LowerTorso: 7;
    readonly Neck: 19;
    readonly Pelvis: 0;
    readonly RightElbow: 17;
    readonly RightFoot: 6;
    readonly RightHip: 4;
    readonly RightLeg: 5;
    readonly RightShoulder: 15;
    readonly RightUpperArm: 16;
    readonly RightWrist: 18;
    readonly UnderNeck: 10;
    readonly Unknown: -1;
    readonly UpperTorso: 8;
};

export class Checkpoint {
    /** Creates a GTA checkpoint only for this client, in dimension 0; it exists while the local player is within `streamingDistance` metres (300 by default). Defaults: `nextPos` = `pos`, radius 0, height 0, colour 255, 255, 255, 255, icon colour = colour; channels are clamped to 0–255. */
    constructor(type: number, pos: Vector3Like, nextPos?: Vector3Like, radius?: number, height?: number, color?: { r: number; g: number; b: number; a?: number }, iconColor?: { r: number; g: number; b: number; a?: number }, streamingDistance?: number);
    /** A fresh list of server checkpoints followed by local ones from all resources. On a `RemoteCheckpoint`, changes to position, dimension, size, colour, visibility, type, `nextPos` and `iconColor` affect this client only. Only the server can remove it. */
    static readonly all: Array<Checkpoint | RemoteCheckpoint>;
    /** How many checkpoints Checkpoint.all holds. */
    static readonly count: number;
    /** Looks up a local checkpoint by its negative ID or a server checkpoint by its server ID. Returns `null` if absent. */
    static get(id: number): Checkpoint | RemoteCheckpoint | null;
    /** The same as Checkpoint.get. */
    static getByID(id: number): Checkpoint | RemoteCheckpoint | null;
    /** The server's checkpoint with that id, as a plain object; null for none (local checkpoints are not searched). */
    static getByRemoteID(id: number): RemoteCheckpoint | null;
    /** Finds a local or server checkpoint by its GTA handle. Returns `null` for 0 or an unknown handle. */
    static getByScriptID(scriptID: number): Checkpoint | RemoteCheckpoint | null;
    /** GTA checkpoint type (`CheckpointType`). The local default is 0. Changing it recreates the checkpoint on this client. */
    checkpointType: number;
    /** Colour (SET_CHECKPOINT_RGBA), white by default; each component is clamped to 0..255, and a missing one keeps its value on assigning. On the server's checkpoint, assigning recolours it for this client only, unclamped. */
    get color(): { r: number; g: number; b: number; a: number };
    set color(value: { r?: number; g?: number; b?: number; a?: number });
    /** Removes the key from the checkpoint's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it exists in: the local player's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. On the server's checkpoint, assigning moves it for this client only. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the checkpoint's own metadata on this client (on the server's checkpoint, until the server removes it). */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomCheckpointMeta, K, unknown>;
    /** The keys of the checkpoint's own metadata (setMeta). */
    getMetaDataKeys(): string[];
    /** Whether the checkpoint's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Height from `pos.z` in metres. Only local checkpoints clamp negative values to 0. Pass a non-negative value for server checkpoints. */
    height: number;
    /** Icon colour. Client-side changes to a server checkpoint affect only its local copy. */
    get iconColor(): { r: number; g: number; b: number; a: number };
    set iconColor(value: { r?: number; g?: number; b?: number; a?: number });
    /** A local checkpoint's id is negative and unique on this client; the server's checkpoints have the server's id. */
    readonly id: number;
    /** Whether a valid entity stands inside it (isPointIn of its pos) in a matching dimension: the checkpoint's must equal the entity's unless it is -2147483648. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number }): boolean;
    /** Check `valid` first. A destroyed local object throws. Checks the horizontal radius and the height between `pos.z` and `pos.z + height`. */
    isPointIn(point: Vector3Like): boolean;
    /** False for a local checkpoint; the server's checkpoints read true. */
    readonly isRemote: boolean;
    /** True while GTA has the checkpoint: visible, in the local player's dimension and within streamingDistance of the local player. The server's checkpoint: while the client draws it, visible, in the local player's dimension and within streamingDistance (0: at any distance). */
    readonly isStreamedIn: boolean;
    /** For server checkpoints pass all three coordinates or missing components become 0 on this client. Local checkpoints keep omitted components. The arrow points here, by default at `pos`. */
    get nextPos(): Vector3Like;
    set nextPos(value: Partial<Vector3Like>);
    /** Its position, a copy; assigning makes the GTA checkpoint again there, a missing or non-numeric component keeping its value. On the server's checkpoint, assigning moves it for this client only. */
    get pos(): Vector3Like;
    set pos(value: Partial<Vector3Like>);
    /** Radius in metres. Only local checkpoints clamp negative values to 0. Pass a non-negative value for server checkpoints. */
    radius: number;
    /** The server's id of a checkpoint of the server; 0 for one this client made. */
    readonly remoteId: number;
    /** 0 for a local checkpoint; the server's checkpoints read their id, as remoteId. */
    readonly remoteID: number;
    /** GTA handle. For both local and server checkpoints it is 0 until GTA creates the checkpoint, including when hidden, out of range or in another dimension. */
    readonly scriptID: number;
    /** Stores the value under the key in the checkpoint's own metadata on this client and fires metaChange (checkpoint, key, value, old value); an object sets each of its entries. On the server's checkpoint the metadata goes when the server removes it. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomCheckpointMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomCheckpointMeta, unknown>): void;
    /** Distance in metres from the local player within which GTA has the checkpoint: as given to the constructor, at least 1, 300 by default. On the server's checkpoint 0 draws it at any distance. */
    readonly streamingDistance: number;
    /** BaseObjectType.Checkpoint (8). */
    readonly type: 8;
    /** True until destroy() or the stop of its resource. The server's checkpoints are valid while this client keeps them. */
    readonly valid: boolean;
    /** Whether it is shown, true by default; a hidden local checkpoint has no GTA checkpoint. On the server's checkpoint, assigning hides it for this client only. */
    visible: boolean;
    /** Resolves once GTA has the checkpoint; rejects with the error of CREATE_CHECKPOINT, or with "checkpoint is outside its streaming range" when it is not made (hidden, another dimension, out of range). Only local checkpoints have it. */
    waitForSpawn(): Promise<void>;
}

export const CheckpointType: {
    readonly Checkerboard: 21;
    readonly CycleArrow: 20;
    readonly Cylinder: 44;
    readonly Cylinder1: 45;
    readonly Cylinder2: 46;
    readonly Cylinder3: 47;
    readonly Cylinder4: 48;
    readonly Cylinder5: 49;
    readonly CylinderCheckerboard: 4;
    readonly CylinderCheckerboard2: 10;
    readonly CylinderCheckerboard3: 26;
    readonly CylinderCheckerboard4: 31;
    readonly CylinderCheckerboard5: 36;
    readonly CylinderCycleArrow: 3;
    readonly CylinderCycleArrow2: 9;
    readonly CylinderCycleArrow3: 25;
    readonly CylinderCycleArrow4: 30;
    readonly CylinderCycleArrow5: 35;
    readonly CylinderDoubleArrow: 1;
    readonly CylinderDoubleArrow2: 7;
    readonly CylinderDoubleArrow3: 23;
    readonly CylinderDoubleArrow4: 28;
    readonly CylinderDoubleArrow5: 33;
    readonly CylinderSingleArrow: 0;
    readonly CylinderSingleArrow2: 6;
    readonly CylinderSingleArrow3: 22;
    readonly CylinderSingleArrow4: 27;
    readonly CylinderSingleArrow5: 32;
    readonly CylinderTripleArrow: 2;
    readonly CylinderTripleArrow2: 8;
    readonly CylinderTripleArrow3: 24;
    readonly CylinderTripleArrow4: 29;
    readonly CylinderTripleArrow5: 34;
    readonly CylinderWrench: 5;
    readonly CylinderWrench2: 11;
    readonly DoubleArrow: 18;
    readonly Empty: 41;
    readonly Empty2: 43;
    readonly Empty3: 50;
    readonly Empty4: 51;
    readonly Empty5: 52;
    readonly Empty6: 53;
    readonly Ring: 42;
    readonly RingBicycle: 62;
    readonly RingBike: 61;
    readonly RingBoat: 59;
    readonly RingCar: 60;
    readonly RingCheckerboard: 16;
    readonly RingChopper: 58;
    readonly RingCycleArrow: 15;
    readonly RingDollar: 54;
    readonly RingDoubleArrow: 13;
    readonly RingJetpack: 65;
    readonly RingParachute: 64;
    readonly RingPlane: 57;
    readonly RingPlaneDown: 40;
    readonly RingPlaneLeft: 38;
    readonly RingPlaneRight: 39;
    readonly RingPlaneUp: 37;
    readonly RingQuestionMark: 56;
    readonly RingSingleArrow: 12;
    readonly RingTripleArrow: 14;
    readonly RingTruck: 63;
    readonly RingWhirl: 66;
    readonly RingWolf: 55;
    readonly SingleArrow: 17;
    readonly TripleArrow: 19;
};

export class ColShape {
    /** Base class of the colshapes this client creates (ColshapeSphere, ColshapeCylinder, ColshapeCircle, ColshapeCuboid, ColshapeRectangle, ColshapePolygon); `Colshape` is the same class, and `new ColShape()` throws a TypeError. `ColShape.all`, `ColShape.get(id)` and `ColShape.getByRemoteID(id)` also give the server's colshapes, which answer `instanceof` with ColShape and the class of their kind. */
    private constructor();
    /** The server's colshapes this client has, as read-only plain objects, then the local colshapes of every resource and kind. A new array on each read; ColShape and Colshape are one class. */
    static readonly all: Array<ColShape | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many colshapes ColShape.all holds. */
    static readonly count: number;
    /** A local colshape by its id (negative), else the server's by its id; null for none. */
    static get(id: number): ColShape | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): ColShape | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's colshape with that id, as a read-only plain object; null for none (local colshapes are not searched). */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Its shape as ColShapeType: Sphere 0, Cylinder 1, Circle 2, Cuboid 3, Rectangle 4, Polygon 6. */
    readonly colshapeType: number;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. Only local colshapes have it. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. Read-only on the server's colshapes. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. Only local colshapes have it. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. Only local colshapes have it. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. Only local colshapes have it. */
    getMetaKeys(): string[];
    /** Half the size on each axis of a cuboid or rectangle (z 0), a copy; {0, 0, 0} for other kinds. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. Only local colshapes have it. */
    hasMeta(key: string): boolean;
    /** A cylinder's height in metres from pos.z up; 0 for other kinds. */
    readonly height: number;
    /** A local colshape's id is negative and unique on this client; the server's colshapes have the server's id. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Tests the point against the shape in world coordinates. Circles and rectangles ignore height. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false for a local colshape; the server's ones read true. */
    readonly isRemote: false;
    /** Its shape as text: "sphere", "cylinder", "circle", "box" (a cuboid), "rectangle" or "polygon". */
    readonly kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon";
    /** Copy of the upper bounding corner. For cylinders z is `pos.z + height`, for circles and rectangles it is zero, and for polygons it is `maxZ`. */
    readonly max: Vector3Like;
    /** The top of a polygon's height range; 0 for other kinds. */
    readonly maxZ: number;
    /** Copy of the lower bounding corner. For cylinders z is `pos.z`, for circles and rectangles it is zero, and for polygons it is `minZ`. */
    readonly min: Vector3Like;
    /** The bottom of a polygon's height range; 0 for other kinds. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** A polygon's corners as {x, y}; [] for other kinds. */
    readonly points: Vector2Like[];
    /** Its centre, a copy: of a sphere or circle (z 0), the base of a cylinder, the middle of a cuboid or rectangle (z 0) or of a polygon's bounding box. Read-only. */
    readonly pos: Vector3Like;
    /** Radius in metres of a sphere, cylinder or circle (a negative one becomes 0); 0 for other kinds. */
    readonly radius: number;
    /** Always 0 for a local colshape; the server's ones have their id here. */
    readonly remoteId: 0;
    /** Always 0 for a local colshape; the server's ones have their id here. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. Only local colshapes have it. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. The server's colshapes are valid while this client keeps them. */
    readonly valid: boolean;
}

export const ColShapeType: {
    readonly CheckpointCylinder: 5;
    readonly Circle: 2;
    readonly Cuboid: 3;
    readonly Cylinder: 1;
    readonly Polygon: 6;
    readonly Rectangle: 4;
    readonly Sphere: 0;
};

export class Colshape {
    /** Base class of the colshapes this client creates (ColshapeSphere, ColshapeCylinder, ColshapeCircle, ColshapeCuboid, ColshapeRectangle, ColshapePolygon); `ColShape` is the same class, and `new Colshape()` throws a TypeError. `Colshape.all`, `Colshape.get(id)` and `Colshape.getByRemoteID(id)` also give the server's colshapes, which answer `instanceof` with Colshape and the class of their kind. */
    private constructor();
    /** The server's colshapes this client has, as read-only plain objects, then the local colshapes of every resource and kind. A new array on each read; ColShape and Colshape are one class. */
    static readonly all: Array<Colshape | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many colshapes ColShape.all holds. */
    static readonly count: number;
    /** A local colshape by its id (negative), else the server's by its id; null for none. */
    static get(id: number): Colshape | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): Colshape | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's colshape with that id, as a read-only plain object; null for none (local colshapes are not searched). */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Its shape as ColShapeType: Sphere 0, Cylinder 1, Circle 2, Cuboid 3, Rectangle 4, Polygon 6. */
    readonly colshapeType: number;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. Only local colshapes have it. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. Read-only on the server's colshapes. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. Only local colshapes have it. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. Only local colshapes have it. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. Only local colshapes have it. */
    getMetaKeys(): string[];
    /** Half the size on each axis of a cuboid or rectangle (z 0), a copy; {0, 0, 0} for other kinds. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. Only local colshapes have it. */
    hasMeta(key: string): boolean;
    /** A cylinder's height in metres from pos.z up; 0 for other kinds. */
    readonly height: number;
    /** A local colshape's id is negative and unique on this client; the server's colshapes have the server's id. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Tests the point against the shape in world coordinates. Circles and rectangles ignore height. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false for a local colshape; the server's ones read true. */
    readonly isRemote: false;
    /** Its shape as text: "sphere", "cylinder", "circle", "box" (a cuboid), "rectangle" or "polygon". */
    readonly kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon";
    /** Copy of the upper bounding corner. For cylinders z is `pos.z + height`, for circles and rectangles it is zero, and for polygons it is `maxZ`. */
    readonly max: Vector3;
    /** The top of a polygon's height range; 0 for other kinds. */
    readonly maxZ: number;
    /** Copy of the lower bounding corner. For cylinders z is `pos.z`, for circles and rectangles it is zero, and for polygons it is `minZ`. */
    readonly min: Vector3;
    /** The bottom of a polygon's height range; 0 for other kinds. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** A polygon's corners as {x, y}; [] for other kinds. */
    readonly points: Vector2[];
    /** Its centre, a copy: of a sphere or circle (z 0), the base of a cylinder, the middle of a cuboid or rectangle (z 0) or of a polygon's bounding box. Read-only. */
    readonly pos: Vector3;
    /** Radius in metres of a sphere, cylinder or circle (a negative one becomes 0); 0 for other kinds. */
    readonly radius: number;
    /** Always 0 for a local colshape; the server's ones have their id here. */
    readonly remoteId: 0;
    /** Always 0 for a local colshape; the server's ones have their id here. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. Only local colshapes have it. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. The server's colshapes are valid while this client keeps them. */
    readonly valid: boolean;
}

export class ColshapeCircle {
    /** Creates a circle colshape of `radius` metres around x, y at any height, only for this client, in dimension 0. `entityEnterColshape`/`entityLeaveColshape` report the local player and the players, vehicles, NPCs and objects streamed in, `playerEnterColShape`/`playerExitColShape` the local player alone; `playersOnly = true` leaves players only, other players too. There are no defaults: a missing or negative radius is 0 and a missing coordinate leaves the shape empty. */
    constructor(x: number, y: number, radius: number);
    /** The circles: the server's ones (as read-only plain objects) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<ColshapeCircle | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many circles ColshapeCircle.all holds. */
    static readonly count: number;
    /** As ColShape.get, but null for a colshape of another kind. */
    static get(id: number): ColshapeCircle | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): ColshapeCircle | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's circle with that id, as a read-only plain object; null for none and for a colshape of another kind. */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Always ColShapeType.Circle (2). */
    readonly colshapeType: 2;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Always {0, 0, 0}: only a cuboid or rectangle has half extents. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always 0: only a cylinder has a height. */
    readonly height: number;
    /** Negative (-1, -2 ...), unique among this client's local colshapes. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Tests the horizontal distance from `pos` against `radius`. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false: the colshape is local. */
    readonly isRemote: false;
    /** Always "circle". */
    readonly kind: "circle";
    /** The largest corner of the circle's bounding box, a copy: x and y plus the radius, z 0. */
    readonly max: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly maxZ: number;
    /** The smallest corner of the circle's bounding box, a copy: x and y minus the radius, z 0. */
    readonly min: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** Always []: only a polygon has points. */
    readonly points: Vector2[];
    /** The circle's centre, a copy; z is always 0. */
    readonly pos: Vector3;
    /** The circle's radius in metres, as given; a negative one becomes 0. */
    readonly radius: number;
    /** Always 0: a local colshape has no server id. */
    readonly remoteId: 0;
    /** Always 0: a local colshape has no server id. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
}

export class ColshapeCuboid {
    /** Creates a box colshape between two opposite corners given in any order, only for this client, in dimension 0. `entityEnterColshape`/`entityLeaveColshape` report the local player and the players, vehicles, NPCs and objects streamed in, `playerEnterColShape`/`playerExitColShape` the local player alone; `playersOnly = true` leaves players only, other players too. There are no defaults: a missing coordinate leaves the shape empty. */
    constructor(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number);
    /** The cuboids: the server's ones (as read-only plain objects) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<ColshapeCuboid | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many cuboids ColshapeCuboid.all holds. */
    static readonly count: number;
    /** As ColShape.get, but null for a colshape of another kind. */
    static get(id: number): ColshapeCuboid | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): ColshapeCuboid | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's cuboid with that id, as a read-only plain object; null for none and for a colshape of another kind. */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Always ColShapeType.Cuboid (3). */
    readonly colshapeType: 3;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Half the box's size on each axis, a copy. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always 0: only a cylinder has a height. */
    readonly height: number;
    /** Negative (-1, -2 ...), unique among this client's local colshapes. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Checks all three axes against the `halfExtents` around `pos`. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false: the colshape is local. */
    readonly isRemote: false;
    /** Always "box". */
    readonly kind: "box";
    /** The box's corner with the largest coordinates, a copy. */
    readonly max: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly maxZ: number;
    /** The box's corner with the smallest coordinates, a copy. */
    readonly min: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** Always []: only a polygon has points. */
    readonly points: Vector2[];
    /** The middle of the box, a copy. */
    readonly pos: Vector3;
    /** Always 0: a cuboid has no radius. */
    readonly radius: number;
    /** Always 0: a local colshape has no server id. */
    readonly remoteId: 0;
    /** Always 0: a local colshape has no server id. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
}

export class ColshapeCylinder {
    /** Creates a cylinder colshape of `radius` metres around x, y, from z up to z + `height`, only for this client, in dimension 0. `entityEnterColshape`/`entityLeaveColshape` report the local player and the players, vehicles, NPCs and objects streamed in, `playerEnterColShape`/`playerExitColShape` the local player alone; `playersOnly = true` leaves players only, other players too. There are no defaults: a missing or negative size is 0 and a missing coordinate leaves the shape empty. */
    constructor(x: number, y: number, z: number, radius: number, height: number);
    /** The cylinders: the server's ones (as read-only plain objects) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<ColshapeCylinder | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many cylinders ColshapeCylinder.all holds. */
    static readonly count: number;
    /** As ColShape.get, but null for a colshape of another kind. */
    static get(id: number): ColshapeCylinder | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): ColshapeCylinder | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's cylinder with that id, as a read-only plain object; null for none and for a colshape of another kind. */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Always ColShapeType.Cylinder (1). */
    readonly colshapeType: 1;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Always {0, 0, 0}: only a cuboid or rectangle has half extents. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Height in metres from pos.z up, as given; a negative one becomes 0. */
    readonly height: number;
    /** Negative (-1, -2 ...), unique among this client's local colshapes. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Checks the horizontal radius and the height between `pos.z` and `pos.z + height`. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false: the colshape is local. */
    readonly isRemote: false;
    /** Always "cylinder". */
    readonly kind: "cylinder";
    /** The largest corner of the cylinder's bounding box, a copy: x and y plus the radius, z pos.z + height. */
    readonly max: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly maxZ: number;
    /** The smallest corner of the cylinder's bounding box, a copy: x and y minus the radius, z pos.z. */
    readonly min: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** Always []: only a polygon has points. */
    readonly points: Vector2[];
    /** The centre of the cylinder's base, a copy; it reaches up from there by height. */
    readonly pos: Vector3;
    /** The cylinder's radius in metres, as given; a negative one becomes 0. */
    readonly radius: number;
    /** Always 0: a local colshape has no server id. */
    readonly remoteId: 0;
    /** Always 0: a local colshape has no server id. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
}

export class ColshapePolygon {
    /** Creates a polygon colshape from its corners (objects with x, y, or a flat list x1, y1, x2, y2, … as the server takes them) between `minZ` and `maxZ` given in any order, only for this client, in dimension 0; non-numeric values count as 0, an odd last number is dropped, and fewer than 3 corners contain nothing. `entityEnterColshape`/`entityLeaveColshape` report the local player and the players, vehicles, NPCs and objects streamed in, `playerEnterColShape`/`playerExitColShape` the local player alone; `playersOnly = true` leaves players only, other players too. */
    constructor(minZ: number, maxZ: number, points: Vector2Like[]);
    constructor(minZ: number, maxZ: number, points: number[]);
    /** The polygons: the server's ones (as read-only plain objects) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<ColshapePolygon | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many polygons ColshapePolygon.all holds. */
    static readonly count: number;
    /** As ColShape.get, but null for a colshape of another kind. */
    static get(id: number): ColshapePolygon | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): ColshapePolygon | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's polygon with that id, as a read-only plain object; null for none and for a colshape of another kind. */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Always ColShapeType.Polygon (6). */
    readonly colshapeType: 6;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Always {0, 0, 0}: only a cuboid or rectangle has half extents. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always 0: only a cylinder has a height. */
    readonly height: number;
    /** Negative (-1, -2 ...), unique among this client's local colshapes. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Checks the polygon by the even-odd rule between `minZ` and `maxZ`. Fewer than three vertices give `false`. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false: the colshape is local. */
    readonly isRemote: false;
    /** Always "polygon". */
    readonly kind: "polygon";
    /** The largest x and y of its points, with maxZ; a copy. */
    readonly max: Vector3;
    /** The top of the height range: the larger of the two heights given. */
    readonly maxZ: number;
    /** The smallest x and y of its points, with minZ; a copy. */
    readonly min: Vector3;
    /** The bottom of the height range: the smaller of the two heights given. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** Its corners as {x, y} copies; a non-numeric value became 0. */
    readonly points: Vector2[];
    /** The middle of the polygon's bounding box, z halfway between minZ and maxZ; a copy. */
    readonly pos: Vector3;
    /** Always 0: a polygon has no radius. */
    readonly radius: number;
    /** Always 0: a local colshape has no server id. */
    readonly remoteId: 0;
    /** Always 0: a local colshape has no server id. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
}

export class ColshapeRectangle {
    /** Creates a rectangle colshape between two opposite corners given in any order, at any height, only for this client, in dimension 0. `entityEnterColshape`/`entityLeaveColshape` report the local player and the players, vehicles, NPCs and objects streamed in, `playerEnterColShape`/`playerExitColShape` the local player alone; `playersOnly = true` leaves players only, other players too. There are no defaults: a missing coordinate leaves the shape empty. */
    constructor(x1: number, y1: number, x2: number, y2: number);
    /** The rectangles: the server's ones (as read-only plain objects) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<ColshapeRectangle | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many rectangles ColshapeRectangle.all holds. */
    static readonly count: number;
    /** As ColShape.get, but null for a colshape of another kind. */
    static get(id: number): ColshapeRectangle | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): ColshapeRectangle | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's rectangle with that id, as a read-only plain object; null for none and for a colshape of another kind. */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector2Like; max: Vector2Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Always ColShapeType.Rectangle (4). */
    readonly colshapeType: 4;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Half the rectangle's size on x and y, a copy; z is 0. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always 0: only a cylinder has a height. */
    readonly height: number;
    /** Negative (-1, -2 ...), unique among this client's local colshapes. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Checks the bounds `pos ± halfExtents` along X and Y at any height. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false: the colshape is local. */
    readonly isRemote: false;
    /** Always "rectangle". */
    readonly kind: "rectangle";
    /** The rectangle's corner with the largest x and y as a Vector2, a copy. */
    readonly max: Vector2;
    /** Always 0: only a polygon has a height range. */
    readonly maxZ: number;
    /** The rectangle's corner with the smallest x and y as a Vector2, a copy. */
    readonly min: Vector2;
    /** Always 0: only a polygon has a height range. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** Always []: only a polygon has points. */
    readonly points: Vector2[];
    /** The middle of the rectangle, a copy; z is always 0. */
    readonly pos: Vector3;
    /** Always 0: a rectangle has no radius. */
    readonly radius: number;
    /** Always 0: a local colshape has no server id. */
    readonly remoteId: 0;
    /** Always 0: a local colshape has no server id. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
}

export class ColshapeSphere {
    /** Creates a sphere colshape of `radius` metres around x, y, z, only for this client, in dimension 0. `entityEnterColshape`/`entityLeaveColshape` report the local player and the players, vehicles, NPCs and objects streamed in, `playerEnterColShape`/`playerExitColShape` the local player alone; `playersOnly = true` leaves players only, other players too. There are no defaults: a missing or negative radius is 0 and a missing coordinate leaves the shape empty. */
    constructor(x: number, y: number, z: number, radius: number);
    /** The spheres: the server's ones (as read-only plain objects) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<ColshapeSphere | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many spheres ColshapeSphere.all holds. */
    static readonly count: number;
    /** As ColShape.get, but null for a colshape of another kind. */
    static get(id: number): ColshapeSphere | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as get. */
    static getByID(id: number): ColshapeSphere | { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's sphere with that id, as a read-only plain object; null for none and for a colshape of another kind. */
    static getByRemoteID(id: number): { type: 7; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; pos: Vector3Like; dimension: number; kind: "sphere" | "cylinder" | "circle" | "box" | "rectangle" | "polygon"; colshapeType: number; playersOnly: boolean; radius: number; height: number; halfExtents: Vector3Like; min: Vector3Like; max: Vector3Like; points: Vector2Like[]; minZ: number; maxZ: number; isPointIn(point: Vector3Like): boolean; isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Always ColShapeType.Sphere (0). */
    readonly colshapeType: 0;
    /** Removes the key from the colshape's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Destroys a local shape. Fires `entityLeaveColshape` for each valid entity inside before `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it works in: an entity's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. The local player's enter and leave events follow it. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: the colshape's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K, unknown>;
    /** The keys of the colshape's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Always {0, 0, 0}: only a cuboid or rectangle has half extents. */
    readonly halfExtents: Vector3Like;
    /** Whether the colshape's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always 0: only a cylinder has a height. */
    readonly height: number;
    /** Negative (-1, -2 ...), unique among this client's local colshapes. */
    readonly id: number;
    /** Tests the entity position with `isPointIn`. Accepts an entity, server ID or negative local ID. Dimensions must match unless the shape uses −2147483648. With `playersOnly`, other entities never count. */
    isEntityIn(entity: { valid: boolean; pos: Vector3Like; dimension?: number; type?: number } | number): boolean;
    /** Check `valid` first. A destroyed local object throws. Tests the 3D distance from `pos` against `radius`. */
    isPointIn(point: Vector3Like): boolean;
    /** Always false: the colshape is local. */
    readonly isRemote: false;
    /** Always "sphere". */
    readonly kind: "sphere";
    /** The largest corner of the sphere's bounding box, a copy: pos plus the radius on each axis. */
    readonly max: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly maxZ: number;
    /** The smallest corner of the sphere's bounding box, a copy: pos minus the radius on each axis. */
    readonly min: Vector3;
    /** Always 0: only a polygon has a height range. */
    readonly minZ: number;
    /** Whether only players count, false by default: for isEntityIn and for the enter and leave events of a colshape of this client's scripts. A server's colshape reads the flag the server gave it. */
    playersOnly: boolean;
    /** Always []: only a polygon has points. */
    readonly points: Vector2[];
    /** The sphere's centre, a copy. */
    readonly pos: Vector3;
    /** The sphere's radius in metres, as given; a negative one becomes 0. */
    readonly radius: number;
    /** Always 0: a local colshape has no server id. */
    readonly remoteId: 0;
    /** Always 0: a local colshape has no server id. */
    readonly remoteID: 0;
    /** Stores the value under the key in the colshape's own metadata on this client and fires metaChange (colshape, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta, unknown>): void;
    /** BaseObjectType.ColShape (7). */
    readonly type: 7;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
}

export const ConfigFlag: {
    /** Keeps the current selection when ammo runs out. GTA still selects equipment on vehicle entry. */
    readonly DisableAutoWeaponSwap: "DISABLE_AUTO_WEAPON_SWAP";
    /** Darkens lit windows and signs. Street and vehicle lights stay on. */
    readonly DisableEmissiveLightsRendering: "DISABLE_EMISSIVE_LIGHTS_RENDERING";
    /** Disables the cinematic idle camera on foot and in vehicles. */
    readonly DisableIdleCamera: "DISABLE_IDLE_CAMERA";
    /** Keeps hats and glasses in place during melee hits. */
    readonly DisablePedPropKnockOff: "DISABLE_PED_PROP_KNOCK_OFF";
    /** Uses multiplayer vehicle entry animations by default. Set to false to allow available single-player animations for non-male ped personalities. */
    readonly DisableSPEnterVehicleClipset: "DISABLE_SP_ENTER_VEHICLE_CLIPSET";
    /** Leaves the engine running when the driver exits. */
    readonly DisableVehicleEngineShutdownOnLeave: "DISABLE_VEHICLE_ENGINE_SHUTDOWN_ON_LEAVE";
    /** Hides time-dependent props at all hours. Overrides ForceShowNightProps. */
    readonly ForceHideNightProps: "FORCE_HIDE_NIGHT_PROPS";
    /** Shows snow on the ground in any weather. */
    readonly ForceRenderSnow: "FORCE_RENDER_SNOW";
    /** Shows time-dependent props all day unless ForceHideNightProps is set. */
    readonly ForceShowNightProps: "FORCE_SHOW_NIGHT_PROPS";
    /** Allows tyres to burst even on hits with no damage. */
    readonly ForceVehicleTyreBurst: "FORCE_VEHICLE_TYRE_BURST";
    /** Keeps hats on during vehicle entry and reverses the effect of ped reset flag 337. */
    readonly SwapAllowHeadPropInVehicleFlag: "SWAP_ALLOW_HEAD_PROP_IN_VEHICLE_FLAG";
};

export const CookiePriority: {
    readonly High: "HIGH";
    readonly Low: "LOW";
    readonly Medium: "MEDIUM";
};

export const CookieSameSite: {
    readonly LaxMode: "LAX_MODE";
    readonly NoRestriction: "NO_RESTRICTION";
    readonly StrictMode: "STRICT_MODE";
};

export const Discord: {
    /** The Discord user's avatar hash as Discord reports it, not a URL; empty while Discord is not connected. */
    readonly avatar: string;
    /** Clears local activity and fires `discordActivityCleared`. `getActivity()` then returns `null`. Clears the status in Discord only when connected. */
    clearActivity(): void;
    /** A copy of the user of the Discord app on this PC, the id as a string; null while Discord is not connected. */
    readonly currentUser: DiscordUser | null;
    /** The Discord user's discriminator; empty while Discord is not connected. */
    readonly discriminator: string;
    /** A copy of the activity last set, every field filled in (one saved by an earlier run counts); null after clearActivity or when none was set. */
    getActivity(): DiscordActivityOptions | null;
    /** The same as ready: true while the client is connected to the Discord app with a user. */
    readonly isReady: boolean;
    /** The standard launcher supplies no application ID, so the value normally stays `false`. It is `true` when connected to Discord with a signed-in user. */
    readonly ready: boolean;
    /** Updates local activity and fires `discordActivityUpdate`. Sends the activity to Discord when connected. Uses `name` only when `details` is empty or missing. Timestamps accept seconds or milliseconds. */
    updateActivity(options: DiscordActivityOptions): void;
    /** Discord snowflake as a string. Empty when disconnected; never convert it to a JavaScript number. */
    readonly userID: string;
    /** The Discord user's name; empty while Discord is not connected. */
    readonly userName: string;
};

export class Entity {
    /** Only a base class for `instanceof`: players (`varion.Player.local` among them), vehicles, peds, objects and local entities extend it. Entities come from `Entity.getByID`, `Player.all`, `Vehicle.all` and the like, from events, and from the LocalObject, LocalPed and LocalVehicle constructors. */
    private constructor();
    /** Every entity this client knows, as new objects on each read: the local player once it has an id, the other players, the old-path vehicles, peds and objects (streamed in or not), the native vehicles and NPCs its GTA has now, and the local entities not destroyed. Virtual entities are not included. */
    static readonly all: Array<PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | LocalVehicle | LocalPed | LocalObject>;
    /** The entity of that BaseObjectType by its id, through that class's lookup: Player (0), Vehicle (1), Ped (2), Object (3) and VirtualEntity (20) by the server id, LocalObject (19), LocalPed (24) and LocalVehicle (25) by their own id; null for any other type or an id this client does not know. */
    static getByID(type: number, id: number): PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity | LocalVehicle | LocalPed | LocalObject | null;
    /** The same as Entity.getByID for the server's entities: on the client the remote id is the server id. LocalObject, LocalPed and LocalVehicle (19, 24, 25) have no server id and give null. On a class with a lookup of its own (LocalVehicle, LocalPed, LocalObject, WebSocketClient) it takes the id alone and finds that class's object whose remoteId it is. */
    static getByRemoteID(type: number, remoteId: number): PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity | null;
    /** The entity whose GTA handle this is: the local player; a player, old-path vehicle, object or ped the server streams to this client; a local entity not destroyed; or a native vehicle or NPC. null for 0 or below and for any other handle. */
    static getByScriptID(scriptID: number): PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | LocalVehicle | LocalPed | LocalObject | null;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Whether collision is on: for a player or a server entity, the server's setting as this client last got it (true when none was sent); a local entity's own setting (true at creation), which assigning applies in this client's GTA. */
    readonly collision: boolean;
    /** Removes the key from this client's own data on it (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. A local entity keeps its own, until destroy(). */
    deleteMeta(key: string): void;
    /** Refuses at once with a warning: this is the server's entity, destroyed on the server; a client script destroys only its own local objects (LocalVehicle and the like have their own destroy). Nothing in the game is changed. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** The dimension it is in: a player's or server entity's by the newest snapshot (0 when not known), a native vehicle's or NPC's the local player's (the server sends only those), the local player's own; a local entity's own setting, which assigning changes (-2147483648: every dimension). */
    readonly dimension: number;
    /** Whether its GTA entity exists on this client: false while it has none (not streamed in, not created yet) and once it is gone; for a player or server entity also what the newest snapshot found (DOES_ENTITY_EXIST). A local entity: until destroy(); a virtual entity, which never has one: the same as valid. */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Freezes (true) or releases its GTA entity on this client (FREEZE_ENTITY_POSITION); resolves false when it has no GTA entity here or GTA refused. A server entity's frozen property (the server's flag) does not change; a local entity's does, as when it is assigned. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Whether it is frozen: for a player or server entity, the server's setting as this client last got it (false when none was sent), or what a script here assigned since -- assigning freezes this client's GTA copy (FREEZE_ENTITY_POSITION) until the server changes its flag; a local entity's own setting (false at creation), which assigning applies in this client's GTA. A virtual entity's is read-only. */
    readonly frozen: boolean;
    /** The value setMeta stored under the key on this client, the same value that was stored; undefined for none. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. A local entity keeps its own, until destroy(). */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of this client's own data on it (setMeta). A local entity keeps its own, until destroy(). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. A local entity keeps its own, until destroy(). */
    getMetaKeys(): string[];
    /** Its speed in m/s: at once from speed when the object has one; otherwise GTA is asked (GET_ENTITY_SPEED), null when it has no GTA entity here or the game did not answer within 150 ms. */
    getSpeedAsync(): Promise<number | null>;
    /** The same as getStreamSyncedMetaData: the server's stream-synced value under the key, decoded; undefined for none. A local entity has none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** The value the server set as stream-synced data on it (setStreamSyncedMeta), decoded, with a server object in it resolved to this client's object; undefined for none. A value setStreamSyncedMetaData put here reads back as it was set. Cleared when the server streams the entity out of this client. A local entity has none. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** The keys of the stream-synced data this client has for it. A local entity has none. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The same as getStreamSyncedMetaDataKeys. A local entity has none. */
    getStreamSyncedMetaKeys(): string[];
    /** The same as getSyncedMetaData: the server's synced value under the key, decoded; undefined for none. A local entity has none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** The value the server set as synced data on it (setSyncedMeta), decoded, with a server object in it resolved to this client's object; undefined for none. A local entity has none. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** The keys of the synced data (setSyncedMeta on the server) this client has for it. A local entity has none. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** The same as getSyncedMeta; a local entity has no synced data and reads undefined. */
    getVariable<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** Whether this client's own data on it (setMeta) holds the key. A local entity keeps its own, until destroy(). */
    hasMeta(key: string): boolean;
    /** The same as hasStreamSyncedMetaData. A local entity has none. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Whether this client has stream-synced data under the key for it. A local entity has none. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMetaData. A local entity has none. */
    hasSyncedMeta(key: string): boolean;
    /** Whether this client has synced data (setSyncedMeta on the server) under the key for it. A local entity has none. */
    hasSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMeta; a local entity has no synced data and reads false. */
    hasVariable(key: string): boolean;
    /** Its id: a player's or server entity's server id (a native vehicle's or NPC's is the id server scripts know it by, 65536 and up), the local player's own (0 before its first state), a local entity's negative id. */
    readonly id: number;
    /** isDead at once when the object has it; otherwise (a local entity) GTA is asked (IS_ENTITY_DEAD), null when it has no GTA entity here or the game did not answer within 150 ms. */
    isDeadAsync(): Promise<boolean | null>;
    /** True for what the server made: other players, server vehicles, peds, objects and virtual entities, native vehicles and NPCs; false for the local player and for what this client made. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isSpawned: boolean;
    /** For a player or server entity: whether the server streams it to this client and the newest snapshot did not find its GTA entity gone, false once the snapshots stop listing it (it may still wait for its GTA entity: see isSpawned). The local player: valid; a native vehicle or NPC and a local entity: whether it has a GTA entity here. */
    readonly isStreamedIn: boolean;
    /** A new plain object of this client's own data on it (setMeta) on each read. A local entity keeps its own, until destroy(). */
    readonly metaData: CustomMetaValues<ICustomEntityMeta>;
    /** Its position: a player's or server entity's by the newest snapshot (read from GTA while it is streamed in, else the last synced one); the local player's from its own state (the world origin before the first one, with a warning logged once); a native vehicle's or NPC's read from GTA on each read ({0,0,0} while it has none); a local entity's read from GTA while it has its entity, else its last known, and assigning moves it. */
    readonly pos: Vector3;
    /** The same as id. */
    readonly remoteId: number;
    /** The same as id. */
    readonly remoteID: number;
    /** Resets the alpha of its GTA entity on this client (RESET_ENTITY_ALPHA); resolves false when it has no GTA entity here or GTA refused. A local entity also keeps 255 for its re-creation. */
    resetAlpha(): Promise<boolean>;
    /** Its rotation in radians (z is the heading): a player's or server entity's by the newest snapshot, the local player's from its own state, a native vehicle's or NPC's read from GTA on each read; a local entity's read from GTA while it has its entity, else its last known, and assigning turns it. */
    readonly rot: Vector3;
    /** Its GTA handle on this client; 0 while it has no GTA entity here. A virtual entity always reads 0. */
    readonly scriptID: number;
    /** Sets the alpha of its GTA entity on this client (SET_ENTITY_ALPHA): alpha is clamped to 0–255 and made whole (a non-number counts as 0) and skin is passed on as the native's skin flag. Resolves false when it has no GTA entity here or GTA refused. A local entity keeps it, and its re-creation applies it. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Turns collision of its GTA entity on or off on this client (SET_ENTITY_COLLISION); keepPhysics defaults to true. Resolves false when it has no GTA entity here or GTA refused. A server entity's collision property (the server's flag) does not change; a local entity's does, as when it is assigned. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores the value under the key on this client and fires metaChange; an object given alone sets each of its entries. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. A local entity keeps its own, until destroy(). */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Moves its GTA entity on this client (SET_ENTITY_COORDS, clearing the area) and resolves true once that ran; false when it has no GTA entity here, for another player (a warning is logged) or when GTA refused. The server is not told. A local entity's pos changes too, as when it is assigned. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Turns its GTA entity on this client (radians; SET_ENTITY_ROTATION gets degrees, rotation order 2) and resolves true once that ran; false when it has no GTA entity here, for another player (a warning is logged) or when GTA refused. The server is not told. A local entity's rot changes too, as when it is assigned. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Shows or hides its GTA entity on this client with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false when it has no GTA entity here or GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Whether the server streams it to this client, by the newest snapshot; the local player: valid; a native vehicle or NPC and a local entity: whether it has a GTA entity here. */
    readonly streamed: boolean;
    /** A new plain object of the stream-synced data this client has for it on each read. A local entity has none. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomEntityStreamSyncedMeta>;
    /** Its BaseObjectType: Player 0, Vehicle 1, Ped 2, Object 3, VirtualEntity 20; LocalObject 19, LocalPed 24, LocalVehicle 25. */
    readonly type: number;
    /** True while this entity remains in the snapshot or is bound to this client. The local player needs an ID. Local entities stay valid until destroyed. Reusing an ID does not revive an old reference. */
    readonly valid: boolean;
    /** Whether it is visible: a player's or server entity's IS_ENTITY_VISIBLE by the newest snapshot while it is streamed in, else the server's setting (true when none was sent); the local player's: GTA's IS_ENTITY_VISIBLE of its ped in the game, else the server's setting; a native vehicle or NPC always reads true; a local entity's own setting, which assigning applies in this client's GTA. */
    readonly visible: boolean;
}

export const Event: {
    /** The name of the event anyResourceError. */
    readonly anyResourceError: "anyResourceError";
    /** The name of the event anyResourceStart. */
    readonly anyResourceStart: "anyResourceStart";
    /** The name of the event anyResourceStop. */
    readonly anyResourceStop: "anyResourceStop";
    /** The name of the event baseObjectCreate. */
    readonly baseObjectCreate: "baseObjectCreate";
    /** The name of the event baseObjectRemove. */
    readonly baseObjectRemove: "baseObjectRemove";
    /** The name of the event changedVehicleSeat. */
    readonly changedVehicleSeat: "changedVehicleSeat";
    /** The name of the event connectionComplete. */
    readonly connectionComplete: "connectionComplete";
    /** The name of the event connectionQueue. */
    readonly connectionQueue: "connectionQueue";
    /** The name of the event connectionState. */
    readonly connectionState: "connectionState";
    /** The name of the event consoleCommand. */
    readonly consoleCommand: "consoleCommand";
    /** The name of the event disconnect. */
    readonly disconnect: "disconnect";
    /** The name of the event discordActivityCleared. */
    readonly discordActivityCleared: "discordActivityCleared";
    /** The name of the event discordActivityUpdate. */
    readonly discordActivityUpdate: "discordActivityUpdate";
    /** The name of the event discordDisconnect. */
    readonly discordDisconnect: "discordDisconnect";
    /** The name of the event discordReady. */
    readonly discordReady: "discordReady";
    /** The name of the event discordUserChange. */
    readonly discordUserChange: "discordUserChange";
    /** The name of the event enteredVehicle. */
    readonly enteredVehicle: "enteredVehicle";
    /** The name of the event entityEnterColshape. */
    readonly entityEnterColshape: "entityEnterColshape";
    /** The name of the event entityHitEntity. */
    readonly entityHitEntity: "entityHitEntity";
    /** The name of the event entityLeaveColshape. */
    readonly entityLeaveColshape: "entityLeaveColshape";
    /** The name of the event entityStreamIn. */
    readonly entityStreamIn: "entityStreamIn";
    /** The name of the event entityStreamOut. */
    readonly entityStreamOut: "entityStreamOut";
    /** The name of the event everyTick. */
    readonly everyTick: "everyTick";
    /** The name of the event gameEntityCreate. */
    readonly gameEntityCreate: "gameEntityCreate";
    /** The name of the event gameEntityDestroy. */
    readonly gameEntityDestroy: "gameEntityDestroy";
    /** The name of the event gamepadButtonDown. */
    readonly gamepadButtonDown: "gamepadButtonDown";
    /** The name of the event gamepadButtonUp. */
    readonly gamepadButtonUp: "gamepadButtonUp";
    /** The name of the event gamepadConnected. */
    readonly gamepadConnected: "gamepadConnected";
    /** The name of the event gamepadDisconnected. */
    readonly gamepadDisconnected: "gamepadDisconnected";
    /** The name of the event globalMetaChange. */
    readonly globalMetaChange: "globalMetaChange";
    /** The name of the event globalSyncedMetaChange. */
    readonly globalSyncedMetaChange: "globalSyncedMetaChange";
    /** The name of the event headshotBase64. */
    readonly headshotBase64: "headshotBase64";
    /** The name of the event incomingDamage. */
    readonly incomingDamage: "incomingDamage";
    /** The name of the event keydown. */
    readonly keydown: "keydown";
    /** The name of the event keyup. */
    readonly keyup: "keyup";
    /** The name of the event leftVehicle. */
    readonly leftVehicle: "leftVehicle";
    /** The name of the event localeChange. */
    readonly localeChange: "localeChange";
    /** The name of the event localEntityFailed. */
    readonly localEntityFailed: "localEntityFailed";
    /** The name of the event localMetaChange. */
    readonly localMetaChange: "localMetaChange";
    /** The name of the event localStorageError. */
    readonly localStorageError: "localStorageError";
    /** The name of the event metaChange. */
    readonly metaChange: "metaChange";
    /** The name of the event netOwnerChange. */
    readonly netOwnerChange: "netOwnerChange";
    /** The name of the event playerAnimationChange. */
    readonly playerAnimationChange: "playerAnimationChange";
    /** The name of the event playerBulletHit. */
    readonly playerBulletHit: "playerBulletHit";
    /** The name of the event playerDeath. */
    readonly playerDeath: "playerDeath";
    /** The name of the event playerDimensionChange. */
    readonly playerDimensionChange: "playerDimensionChange";
    /** The name of the event playerEnterCheckpoint. */
    readonly playerEnterCheckpoint: "playerEnterCheckpoint";
    /** The name of the event playerEnterColShape. */
    readonly playerEnterColShape: "playerEnterColShape";
    /** The name of the event playerExitCheckpoint. */
    readonly playerExitCheckpoint: "playerExitCheckpoint";
    /** The name of the event playerExitColShape. */
    readonly playerExitColShape: "playerExitColShape";
    /** The name of the event playerInteriorChange. */
    readonly playerInteriorChange: "playerInteriorChange";
    /** The name of the event playerSpawn. */
    readonly playerSpawn: "playerSpawn";
    /** The name of the event playerStartTalking. */
    readonly playerStartTalking: "playerStartTalking";
    /** The name of the event playerStopTalking. */
    readonly playerStopTalking: "playerStopTalking";
    /** The name of the event playerWeaponChange. */
    readonly playerWeaponChange: "playerWeaponChange";
    /** The name of the event playerWeaponShoot. */
    readonly playerWeaponShoot: "playerWeaponShoot";
    /** The name of the event removeEntity. */
    readonly removeEntity: "removeEntity";
    /** The name of the event resourceError. */
    readonly resourceError: "resourceError";
    /** The name of the event resourceStart. */
    readonly resourceStart: "resourceStart";
    /** The name of the event resourceStop. */
    readonly resourceStop: "resourceStop";
    /** The name of the event spawned. */
    readonly spawned: "spawned";
    /** The name of the event startEnteringVehicle. */
    readonly startEnteringVehicle: "startEnteringVehicle";
    /** The name of the event startLeavingVehicle. */
    readonly startLeavingVehicle: "startLeavingVehicle";
    /** The name of the event streamChanged. */
    readonly streamChanged: "streamChanged";
    /** The name of the event streamMounted. */
    readonly streamMounted: "streamMounted";
    /** The name of the event streamSyncedMetaChange. */
    readonly streamSyncedMetaChange: "streamSyncedMetaChange";
    /** The name of the event syncedMetaChange. */
    readonly syncedMetaChange: "syncedMetaChange";
    /** The name of the event taskChange. */
    readonly taskChange: "taskChange";
    /** The name of the event virtualEntityPositionChange. */
    readonly virtualEntityPositionChange: "virtualEntityPositionChange";
    /** The name of the event virtualEntityStreamIn. */
    readonly virtualEntityStreamIn: "virtualEntityStreamIn";
    /** The name of the event virtualEntityStreamOut. */
    readonly virtualEntityStreamOut: "virtualEntityStreamOut";
    /** The name of the event voiceChannelChange. */
    readonly voiceChannelChange: "voiceChannelChange";
    /** The name of the event voiceChannelCreate. */
    readonly voiceChannelCreate: "voiceChannelCreate";
    /** The name of the event voiceChannelDestroy. */
    readonly voiceChannelDestroy: "voiceChannelDestroy";
    /** The name of the event voiceConnection. */
    readonly voiceConnection: "voiceConnection";
    /** The name of the event voicePushToTalk. */
    readonly voicePushToTalk: "voicePushToTalk";
    /** The name of the event weaponDamage. */
    readonly weaponDamage: "weaponDamage";
    /** The name of the event webViewDestroyed. */
    readonly webViewDestroyed: "webViewDestroyed";
    /** The name of the event windowFocusChange. */
    readonly windowFocusChange: "windowFocusChange";
    /** The name of the event windowResolutionChange. */
    readonly windowResolutionChange: "windowResolutionChange";
    /** The name of the event worldObjectPositionChange. */
    readonly worldObjectPositionChange: "worldObjectPositionChange";
    /** The name of the event worldObjectStreamIn. */
    readonly worldObjectStreamIn: "worldObjectStreamIn";
    /** The name of the event worldObjectStreamOut. */
    readonly worldObjectStreamOut: "worldObjectStreamOut";
};

export const File: {
    /** Deletes a file of the scripts folder of this server and resolves true. Rejects with "not_found" when there was none, "read_only" for a resource: path, "invalid_path" or "empty_path" for a bad path, and "File I/O timeout" after 8 s. */
    delete(path: string): Promise<boolean>;
    /** Resolves whether the path names an existing file (a folder reads false); an empty path resolves false at once. Rejects for a path that names nothing allowed ("invalid_path", "unknown_resource" and the like) and with "File I/O timeout" after 8 s. */
    exists(path: string): Promise<boolean>;
    /** Reads UTF-8 (default), `utf-16` or `binary` (`ArrayBuffer`). Plain paths and `cache:<path>` use shared server storage. Use `resource:<name>/<path>` or `@<name>/<path>` for a loaded resource. Rejects invalid or missing files, rejects with `not_utf8` for a file read as text that is not UTF-8 (read it as `binary`), and times out after 8 s. */
    read(path: string, encoding: "binary"): Promise<ArrayBuffer>;
    read(path: string, encoding?: "utf8" | "utf-8" | "utf-16"): Promise<string>;
    read(path: string, encoding?: string): Promise<string | ArrayBuffer>;
    /** The local path a File path names: "resource:<name>/<path>" (or "@<name>/<path>") as Resource.getPath gives it ("" for an unknown resource), anything else inside the scripts folder of this server. It only builds the text and checks nothing. */
    resolvePath(path: string): string;
    /** Writes to the server-specific script files folder and creates missing directories. Strings use UTF-8 by default. With `"base64"` the string is decoded into bytes and invalid input rejects with `invalid_data`. Buffers and their views are written as raw bytes. Returns `true` on success. Errors include `read_only` for resource paths, `invalid_path`, `empty_path`, `storage_full` (a server's scripts may keep 512 MB and 10,000 files and folders), `write_failed` and `File I/O timeout` after 8 seconds. */
    write(path: string, data: string | ArrayBuffer | ArrayBufferView, encoding?: string): Promise<boolean>;
};

export const FileEncoding: {
    readonly Binary: "binary";
    readonly Utf16: "utf-16";
    readonly Utf8: "utf-8";
};

export const FocusData: {
    /** Gives the streaming focus back to the player (CLEAR_FOCUS) and resets the override state. The override a resource set is also cleared when that resource stops. */
    clearFocus(): void;
    /** The entity the last overrideFocus was given; null when it was given a position or nothing is overridden. */
    readonly focusOverrideEntity: { scriptID: number } | null;
    /** A copy of the offset the last overrideFocus was given, as a Vector3, (0, 0, 0) by default. */
    readonly focusOverrideOffset: Vector3Like;
    /** A copy of the focus position: the position given, or the entity's pos at the time of overrideFocus (not updated as it moves); (0, 0, 0) without an override. */
    readonly focusOverridePos: Vector3Like;
    /** True from overrideFocus until clearFocus or the stop of the resource that set it. The runtime keeps this flag; it does not read GTA's focus. */
    readonly isFocusOverridden: boolean;
    /** The same as isFocusOverridden. */
    readonly isFocusOverriden: boolean;
    /** Moves the streaming focus (where the map and world load) to an entity by its scriptID (SET_FOCUS_ENTITY; offset is only stored), to where an entity without a GTA entity here is (its pos), or to a position (SET_FOCUS_POS_AND_VEL with offset as its last three arguments); throws when the native fails. */
    overrideFocus(target: Vector3Like | { scriptID: number; pos?: Vector3Like }, offset?: Vector3Like): void;
};

export class Font {
    /** Wraps a font ID and name. Use `Font.register(path)` to load a font into the game. */
    constructor(fontId: number, name: string);
    /** BaseObject.getByID as it is: the object of that BaseObjectType with that id, not a Font by its id; null for none. */
    static getByID(type: number, id: number): BaseObjectByID;
    /** BaseObject.getByRemoteID as it is: the server's object of that BaseObjectType with that id, not a Font; null for none. */
    static getByRemoteID(type: number, remoteId: number): BaseObjectByRemoteID;
    /** Registers the first font in a streamed `.gfx` file. Use `@resource/file.gfx`, a resource-root path, a path relative to client-main or a stream name. Reuses existing fonts. GTA draws its default font until loading completes. Throws for unsupported files or unavailable game fonts. */
    static register(path: string): Font;
    /** GTA’s font id, 13 and up: what SET_TEXT_FONT, drawText2d/drawText3d and a TextLabel take. */
    readonly fontId: number;
    /** The same as fontId. */
    readonly id: number;
    /** False: a font is this client’s own. */
    readonly isRemote: boolean;
    /** The name GTA’s font library knows the font by; a TextLabel created with it as font name draws with this font. */
    readonly name: string;
    /** 0: a font is this client’s own. */
    readonly remoteID: number;
    toString(): string;
    /** BaseObjectType.Font. */
    readonly type: number;
    /** Always true: a font stays in GTA’s font library for the life of the game. */
    readonly valid: boolean;
}

export const GameFont: {
    readonly ChaletComprimeCologne: 4;
    readonly ChaletLondon: 0;
    readonly CharletComprimeColonge: 4;
    readonly HouseScript: 1;
    readonly Monospace: 2;
    readonly Pricedown: 7;
};

export class Gamepad {
    /** Obtained from `Gamepad.get(index)` or `varion.getGamepads()`: one gamepad's state at the time of the call; `get` returns null for an index without a pad. */
    private constructor();
    /** How many XInput controllers are connected (0..4), as of the last snapshot (up to 20 a second). */
    static readonly count: number;
    /** A snapshot of the index-th connected controller (counted among connected ones, not by XInput slot); null when there is none. The object keeps that state, so call get again for newer input. */
    static get(index: number): Gamepad | null;
    /** Left stick X, -1 (left) to 1 (right), as of the snapshot. */
    readonly axisLeftX: number;
    /** Left stick Y, -1 (down) to 1 (up), as of the snapshot. */
    readonly axisLeftY: number;
    /** Right stick X, -1 (left) to 1 (right), as of the snapshot. */
    readonly axisRightX: number;
    /** Right stick Y, -1 (down) to 1 (up), as of the snapshot. */
    readonly axisRightY: number;
    /** True for every object Gamepad.get returns: controllers that are not connected are not listed. */
    readonly connected: boolean;
    /** The XInput slot as a string (0 to 3). It stays the same while this controller occupies the slot, even when its position in the connected list changes. A later connection can reuse the slot. */
    readonly id: string;
    /** Position in the compact list of connected controllers at the time of the snapshot. It can change when another controller connects or disconnects. */
    readonly index: number;
    /** The same as isButtonPressed: whether the button was held at the snapshot, not the moment it went down. */
    isButtonDown(button: number): boolean;
    /** Whether the button (GamepadButton: A 0 ... DPadRight 15) was held at the snapshot; LT and RT count once the trigger passes XInput's threshold. */
    isButtonPressed(button: number): boolean;
    /** Left trigger, 0 (released) to 1 (fully pressed), as of the snapshot. */
    readonly leftTrigger: number;
    /** Right trigger, 0 (released) to 1 (fully pressed), as of the snapshot. */
    readonly rightTrigger: number;
}

export const GamepadButton: {
    readonly A: number;
    readonly B: number;
    readonly Back: number;
    readonly DPadDown: number;
    readonly DPadLeft: number;
    readonly DPadRight: number;
    readonly DPadUp: number;
    readonly L3: number;
    readonly LB: number;
    readonly LT: number;
    readonly R3: number;
    readonly RB: number;
    readonly RT: number;
    readonly Start: number;
    readonly X: number;
    readonly Y: number;
};

/** Model changes affect every vehicle that shares the handling entry. Use `vehicle.handling` to change one vehicle. Optional fields return `undefined` when GTA cannot read the entry or field. GTA restores its values at session end. */
export class HandlingData {
    /** Creates a record for a model hash with `measured` false and capacity, braking and traction set to zero. Use `getForHash` or `getForName` to populate them. */
    constructor(hash?: number);
    /** Looks up a handling entry by name or hash without requiring a spawned vehicle. Writes affect all vehicles using the entry. Falls back to `getForHash` if the entry is unavailable. */
    static getForHandlingName(handlingNameHash: number | string): HandlingData;
    /** Reads model handling and capacity into a new object. Check `measured` to see whether GTA supplied all five core values. Missing values fall back to saved overrides or zero. */
    static getForHash(modelHash: number): HandlingData;
    /** Hashes the model name and calls `getForHash`. */
    static getForName(modelName: string): HandlingData;
    /** Reapplies saved handling and refreshes the transmission of each loaded vehicle of this model. Resets individual top-speed tweaks. Returns false for a zero hash, no matching vehicles or a failed update. */
    static reloadVehiclePhysics(modelHash: number): boolean;
    /** Rear axle share of drive, also exposed as `driveBiasRear`. */
    acceleration: number;
    antiRollBarBiasFront: number | undefined;
    antiRollBarBiasRear: number | undefined;
    antiRollBarForce: number | undefined;
    /** Copies positive core values to the target vehicle’s handling and refreshes its transmission. Shared handling affects other vehicles too. Resolves true if any field was written, false for a missing handle. */
    applyTo(vehicle: number | { scriptID: number }): Promise<boolean>;
    brakeBiasFront: number | undefined;
    brakeBiasRear: number | undefined;
    /** Brake force multiplier (`fBrakeForce`). */
    brakeForce: number;
    camberStiffnesss: number | undefined;
    centreOfMassOffset: Vector3 | undefined;
    clutchChangeRateScaleDownShift: number | undefined;
    clutchChangeRateScaleUpShift: number | undefined;
    collisionDamageMult: number | undefined;
    /** Integer handling value. */
    damageFlags: number | undefined;
    deformationDamageMult: number | undefined;
    downforceModifier: number | undefined;
    driveBiasFront: number | undefined;
    driveBiasRear: number | undefined;
    driveInertia: number | undefined;
    driveMaxFlatVel: number | undefined;
    engineDamageMult: number | undefined;
    handBrakeForce: number | undefined;
    /** Integer handling value. */
    handlingFlags: number | undefined;
    /** Model or handling entry hash. Zero means no hash was supplied. */
    handlingNameHash: number;
    inertiaMultiplier: Vector3 | undefined;
    initialDragCoeff: number | undefined;
    initialDriveForce: number | undefined;
    /** Integer handling value. */
    initialDriveGears: number | undefined;
    /** Top speed on level ground in m/s. Divide the handling file’s km/h by 3.6. For existing vehicles, call `reloadVehiclePhysics` to refresh the transmission. */
    initialDriveMaxFlatVel: number;
    lowSpeedTractionLossMult: number | undefined;
    mass: number | undefined;
    /** Maximum braking reported for the model or the selected vehicle. */
    maxBraking: number;
    /** Passenger capacity, excluding the driver. Zero if unavailable. */
    maxPassengers: number;
    /** Maximum traction reported for the model or the selected vehicle. */
    maxTraction: number;
    /** True if GTA supplied `acceleration`, `brakeForce`, `initialDriveMaxFlatVel`, `steeringLock` and `tractionCurveMax` at lookup. Saved overrides and defaults can fill gaps. */
    measured: boolean;
    /** Integer handling value. */
    modelFlags: number | undefined;
    /** Integer handling value. */
    monetaryValue: number | undefined;
    oilVolume: number | undefined;
    percentSubmerged: number | undefined;
    percentSubmergedRatio: number | undefined;
    petrolTankVolume: number | undefined;
    rollCentreHeightFront: number | undefined;
    rollCentreHeightRear: number | undefined;
    seatOffsetDistX: number | undefined;
    seatOffsetDistY: number | undefined;
    seatOffsetDistZ: number | undefined;
    /** Sets a numeric field and returns this object. Model overrides persist for the current server. The five fields listed under `measured` reapply when vehicles load. Use `vehicle.handling` to change one vehicle. */
    setField(field: string, value: number): HandlingData;
    /** Steering limit in radians. The handling file stores degrees. */
    steeringLock: number;
    steeringLockRatio: number | undefined;
    suspensionBiasFront: number | undefined;
    suspensionBiasRear: number | undefined;
    suspensionCompDamp: number | undefined;
    suspensionForce: number | undefined;
    suspensionLowerLimit: number | undefined;
    suspensionRaise: number | undefined;
    suspensionReboundDamp: number | undefined;
    suspensionUpperLimit: number | undefined;
    tractionBiasFront: number | undefined;
    tractionBiasRear: number | undefined;
    tractionCurveLateral: number | undefined;
    tractionCurveLateralRatio: number | undefined;
    /** Peak tyre grip (`fTractionCurveMax`). */
    tractionCurveMax: number;
    tractionCurveMaxRatio: number | undefined;
    tractionCurveMin: number | undefined;
    tractionCurveMinRatio: number | undefined;
    tractionLossMult: number | undefined;
    tractionSpringDeltaMax: number | undefined;
    tractionSpringDeltaMaxRatio: number | undefined;
    unkFloat1: number | undefined;
    unkFloat2: number | undefined;
    unkFloat4: number | undefined;
    unkFloat5: number | undefined;
    weaponDamageMult: number | undefined;
}

export const Http: {
    /** A GET through the runtime's shared HttpClient (15 s timeout), limited to the server's own HTTP hosts as HttpClient is. Resolves for any status: ok is true for 2xx, status equals statusCode and text equals body; rejects as HttpClient#get does. */
    get(pathOrUrl: string): Promise<{ ok: boolean; status: number; statusCode: number; url: string; text: string; body: string; headers: Record<string, string> }>;
    /** Parses the response body as JSON for any HTTP status. Check `ok` before using it. Rejects on request or parse failure. The caller supplies `T` and must validate the shape. JSON null returns `null`. */
    getJson<T = any>(pathOrUrl: string): Promise<{ ok: boolean; status: number; statusCode: number; url: string; text: string; body: string; headers: Record<string, string>; json: T | null }>;
};

export class HttpClient {
    /** Creates an HTTP client: http and https requests only to the server's HTTP host or its asset hosts (same host and port), with `connectTimeout` 15000 ms and headers added by `setExtraHeader`. */
    constructor();
    /** The same as new HttpClient(). */
    static create(): HttpClient;
    /** The client with this id; null when there is none or the resource that made it stopped. */
    static getByID(id: number): HttpClient | null;
    /** An invalid or disallowed URL rejects the promise. After URL validation the client blocks CONNECT and returns `statusCode: 0` with an empty body. */
    connect(url: string, body?: string): Promise<IHttpResponse>;
    /** Time limit in milliseconds. A timeout returns `statusCode: 0` and an empty body. 0 uses 15,000 ms. Other numeric values have a 1,000 ms minimum and a 120,000 ms maximum. */
    connectTimeout: number;
    /** A DELETE request with an optional body (sent as text); resolves as get (statusCode 0 when the request fails). */
    delete(url: string, body?: string): Promise<IHttpResponse>;
    /** Lets the client go: HttpClient.getByID no longer finds it and valid turns false. A request already sent still settles. A resource's clients go when it stops. */
    destroy(): void;
    /** GET on a server HTTP host. Returns status, text and lower-case header names without following redirects. Transport failures, timeouts (default 15 s) and responses over 16 MB give `statusCode` 0. Unknown or disallowed hosts throw. */
    get(url: string): Promise<IHttpResponse>;
    /** A copy of the headers setExtraHeader added. */
    getExtraHeaders(): Record<string, string>;
    /** A HEAD request; resolves as get (statusCode 0 when the request fails), with an empty body. */
    head(url: string): Promise<IHttpResponse>;
    /** A number of its own, counted from 1 across the HTTP clients of this game session; HttpClient.getByID finds the client by it. */
    id: number;
    /** An OPTIONS request with an optional body (sent as text); resolves as get (statusCode 0 when the request fails). */
    options(url: string, body?: string): Promise<IHttpResponse>;
    /** A PATCH request; a body starting with { or [ goes as application/json, other text as text/plain, unless a Content-Type header was set. Resolves as get (statusCode 0 when the request fails). */
    patch(url: string, body?: string): Promise<IHttpResponse>;
    /** A POST request; a body starting with { or [ goes as application/json, other text as text/plain, unless a Content-Type header was set. Resolves as get (statusCode 0 when the request fails). */
    post(url: string, body?: string): Promise<IHttpResponse>;
    /** A PUT request; a body starting with { or [ goes as application/json, other text as text/plain, unless a Content-Type header was set. Resolves as get (statusCode 0 when the request fails). */
    put(url: string, body?: string): Promise<IHttpResponse>;
    /** Adds a header (both as text) to every later request of this client. */
    setExtraHeader(header: string, value: string): void;
    /** An invalid or disallowed URL rejects the promise. After URL validation the client blocks TRACE and returns `statusCode: 0` with an empty body. */
    trace(url: string, body?: string): Promise<IHttpResponse>;
    /** True until `destroy()` or until the resource that created the HTTP client stops. */
    readonly valid: boolean;
}

export class Interior {
    /** Use `Interior.getForInteriorID(id)` to obtain a loaded interior. */
    private constructor();
    /** Look up a loaded interior by GTA ID inside `try/catch`. An unknown or unloaded interior throws. Keep later property reads inside `try/catch` too, as GTA can unload the interior. */
    static getForInteriorID(id: number): Interior;
    /** The box around its entities (GTA’s current value, read again on each access). */
    readonly entitiesExtents: { min: Vector3; max: Vector3 };
    /** The portal at this index; throws a RangeError for none. */
    getPortalByIndex(index: number): InteriorPortal;
    /** The room whose name hashes to this (a name is hashed too); throws for none. */
    getRoomByHash(hash: number | string): InteriorRoom;
    /** The room at this index; throws a RangeError for none. */
    getRoomByIndex(index: number): InteriorRoom;
    /** The interior id it was made with. */
    readonly id: number;
    /** How many portals its archetype has (GTA’s current value, read again on each access). */
    readonly portalCount: number;
    /** Where the interior is (GTA’s current value, read again on each access). */
    readonly pos: Vector3;
    /** How many rooms its archetype has (GTA’s current value, read again on each access). */
    readonly roomCount: number;
    /** Its rotation in radians (GTA’s current value, read again on each access). */
    readonly rot: Vector3;
}

export class InteriorPortal {
    /** Obtain portals from an `Interior`. */
    private constructor();
    /** How many corners it has (GTA’s current value, read again on each access). */
    readonly cornerCount: number;
    /** How many entities are attached to it (GTA’s current value, read again on each access). */
    readonly entityCount: number;
    /** Its flags (GTA’s current value, read again on each access). Assigning writes it into the interior’s archetype in GTA (every instance of that interior). */
    flag: number;
    /** Where its corner is; throws a RangeError for none. */
    getCornerPos(cornerIndex: number): Vector3;
    /** The archetype hash of an entity attached to it. */
    getEntityArchetype(entityIndex: number): number;
    /** The flags of an entity attached to it. */
    getEntityFlag(entityIndex: number): number;
    /** Where an entity attached to it is, in the interior. */
    getEntityPos(entityIndex: number): Vector3;
    /** The rotation of an entity attached to it, in radians. */
    getEntityRot(entityIndex: number): Vector3;
    /** Its index in the interior. */
    readonly index: number;
    /** The room it leads from (GTA’s current value, read again on each access). Assigning writes it into the interior’s archetype in GTA (every instance of that interior). */
    roomFrom: number;
    /** The room it leads to (GTA’s current value, read again on each access). Assigning writes it into the interior’s archetype in GTA (every instance of that interior). */
    roomTo: number;
    /** Moves its corner in the archetype in GTA; throws for a corner out of range or an interior not loaded. */
    setCornerPos(cornerIndex: number, value: Vector3Like): void;
    /** Sets the flags of an entity attached to it, in the archetype in GTA. */
    setEntityFlag(entityIndex: number, flag: number): void;
}

export class InteriorRoom {
    /** Obtain rooms from an `Interior`. */
    private constructor();
    /** Its box (GTA’s current value, read again on each access). Assigning writes it into the interior’s archetype in GTA (every instance of that interior). */
    extents: { min: Vector3; max: Vector3 };
    /** Its flags (GTA’s current value, read again on each access). Assigning writes it into the interior’s archetype in GTA (every instance of that interior). */
    flag: number;
    /** Its index in the interior. */
    readonly index: number;
    /** Its name in the archetype (GTA’s current value, read again on each access). */
    readonly name: string;
    /** The hash of its name. */
    readonly nameHash: number;
    /** The hash of its timecycle (GTA’s current value, read again on each access). Assigning writes it into the interior’s archetype in GTA (every instance of that interior). */
    timecycle: number;
}

export const Key: {
    readonly "-": number;
    readonly ",": number;
    readonly ";": number;
    readonly ".": number;
    readonly "'": number;
    readonly "[": number;
    readonly "]": number;
    readonly "/": number;
    readonly "\\": number;
    readonly "`": number;
    readonly "=": number;
    readonly "~": number;
    readonly A: number;
    readonly Alt: number;
    readonly B: number;
    readonly Backspace: number;
    readonly C: number;
    readonly CapsLock: number;
    readonly Clear: number;
    readonly Ctrl: number;
    readonly D: number;
    readonly Delete: number;
    readonly Down: number;
    readonly E: number;
    readonly End: number;
    readonly Enter: number;
    readonly Escape: number;
    readonly F: number;
    readonly F1: number;
    readonly F10: number;
    readonly F11: number;
    readonly F12: number;
    readonly F13: number;
    readonly F14: number;
    readonly F15: number;
    readonly F16: number;
    readonly F17: number;
    readonly F18: number;
    readonly F19: number;
    readonly F2: number;
    readonly F20: number;
    readonly F3: number;
    readonly F4: number;
    readonly F5: number;
    readonly F6: number;
    readonly F7: number;
    readonly F8: number;
    readonly F9: number;
    readonly G: number;
    readonly H: number;
    readonly Home: number;
    readonly I: number;
    readonly Insert: number;
    readonly J: number;
    readonly K: number;
    readonly Key0: number;
    readonly Key1: number;
    readonly Key2: number;
    readonly Key3: number;
    readonly Key4: number;
    readonly Key5: number;
    readonly Key6: number;
    readonly Key7: number;
    readonly Key8: number;
    readonly Key9: number;
    readonly KpAdd: number;
    readonly KpDecimal: number;
    readonly KpDivide: number;
    readonly KpMultiply: number;
    readonly KpSubtract: number;
    readonly L: number;
    readonly Left: number;
    readonly M: number;
    readonly MouseLeft: number;
    readonly MouseMiddle: number;
    readonly MouseRight: number;
    readonly N: number;
    readonly NumLock: number;
    readonly Numpad0: number;
    readonly Numpad1: number;
    readonly Numpad2: number;
    readonly Numpad3: number;
    readonly Numpad4: number;
    readonly Numpad5: number;
    readonly Numpad6: number;
    readonly Numpad7: number;
    readonly Numpad8: number;
    readonly Numpad9: number;
    readonly O: number;
    readonly P: number;
    readonly PageDown: number;
    readonly PageUp: number;
    readonly Q: number;
    readonly R: number;
    readonly Return: number;
    readonly Right: number;
    readonly S: number;
    readonly ScrollLock: number;
    readonly Shift: number;
    readonly Space: number;
    readonly T: number;
    readonly Tab: number;
    readonly U: number;
    readonly Up: number;
    readonly V: number;
    readonly W: number;
    readonly X: number;
    readonly Y: number;
    readonly Z: number;
};

export const KeyCode: {
    readonly "-": number;
    readonly ",": number;
    readonly ";": number;
    readonly ".": number;
    readonly "'": number;
    readonly "[": number;
    readonly "]": number;
    readonly "/": number;
    readonly "\\": number;
    readonly "`": number;
    readonly "=": number;
    readonly "~": number;
    readonly A: number;
    readonly Alt: number;
    readonly B: number;
    readonly Backspace: number;
    readonly C: number;
    readonly CapsLock: number;
    readonly Clear: number;
    readonly Ctrl: number;
    readonly D: number;
    readonly Delete: number;
    readonly Down: number;
    readonly E: number;
    readonly End: number;
    readonly Enter: number;
    readonly Escape: number;
    readonly F: number;
    readonly F1: number;
    readonly F10: number;
    readonly F11: number;
    readonly F12: number;
    readonly F13: number;
    readonly F14: number;
    readonly F15: number;
    readonly F16: number;
    readonly F17: number;
    readonly F18: number;
    readonly F19: number;
    readonly F2: number;
    readonly F20: number;
    readonly F3: number;
    readonly F4: number;
    readonly F5: number;
    readonly F6: number;
    readonly F7: number;
    readonly F8: number;
    readonly F9: number;
    readonly G: number;
    readonly H: number;
    readonly Home: number;
    readonly I: number;
    readonly Insert: number;
    readonly J: number;
    readonly K: number;
    readonly Key0: number;
    readonly Key1: number;
    readonly Key2: number;
    readonly Key3: number;
    readonly Key4: number;
    readonly Key5: number;
    readonly Key6: number;
    readonly Key7: number;
    readonly Key8: number;
    readonly Key9: number;
    readonly KpAdd: number;
    readonly KpDecimal: number;
    readonly KpDivide: number;
    readonly KpMultiply: number;
    readonly KpSubtract: number;
    readonly L: number;
    readonly Left: number;
    readonly M: number;
    readonly MouseLeft: number;
    readonly MouseMiddle: number;
    readonly MouseRight: number;
    readonly N: number;
    readonly NumLock: number;
    readonly Numpad0: number;
    readonly Numpad1: number;
    readonly Numpad2: number;
    readonly Numpad3: number;
    readonly Numpad4: number;
    readonly Numpad5: number;
    readonly Numpad6: number;
    readonly Numpad7: number;
    readonly Numpad8: number;
    readonly Numpad9: number;
    readonly O: number;
    readonly P: number;
    readonly PageDown: number;
    readonly PageUp: number;
    readonly Q: number;
    readonly R: number;
    readonly Return: number;
    readonly Right: number;
    readonly S: number;
    readonly ScrollLock: number;
    readonly Shift: number;
    readonly Space: number;
    readonly T: number;
    readonly Tab: number;
    readonly U: number;
    readonly Up: number;
    readonly V: number;
    readonly W: number;
    readonly X: number;
    readonly Y: number;
    readonly Z: number;
};

export class Keybind {
    /** Registers a key binding of this client, heard with `on("pressed" | "released", handler)`; `key` is a key code or a `KeyCode` name (an unknown name gives 0), `hold` defaults to false. By default it fires only while game controls are on and no cursor or focused WebView is shown; it goes when the resource stops. */
    constructor(key: number | string, hold?: boolean);
    /** Stops the keybind: its handlers go and isPressed reads false (released does not fire). A resource's keybinds are destroyed when it stops. */
    destroy(): void;
    /** Set to `true` to suspend both events. */
    disabled: boolean;
    /** Set to `true` to allow input with a visible cursor or a focused visible WebView. The `gameControlsOnly` check still applies. */
    enableInUi: boolean;
    /** By default, the binding requires game controls to be enabled. Set to `false` to skip this check. */
    gameControlsOnly: boolean;
    /** No effect: the client reports a held key once. Set `repeatIntervalMs` to repeat `pressed`. Defaults to `false`. */
    hold: boolean;
    /** Numeric ID of this binding. */
    readonly id: number;
    /** True from an accepted press until keyup, even if a menu blocks the release event. */
    readonly isPressed: boolean;
    /** Virtual key code resolved from the constructor argument. */
    key: number;
    /** Removes one registration of the handler from that event. */
    off(event: "pressed" | "released", handler: () => void): void;
    /** Registers a `pressed` or `released` handler. The binding must be enabled and pass the `gameControlsOnly` and `enableInUi` checks at the time of each event. Use `off` to unsubscribe. */
    on(event: "pressed" | "released", handler: () => void): void;
    /** Interval in milliseconds between automatic `pressed` events while held. 0 disables automatic repeats. */
    repeatIntervalMs: number;
}

export const LicenseType: {
    readonly Epic: number;
    readonly None: number;
    readonly Rockstar: number;
    readonly Steam: number;
    readonly Xbox: number;
};

export class LocalObject {
    /** Creates a local object only for this client, an instance of Object, from a model hash or name, rotated by `rot` in radians (0, 0, 0 by default), not frozen, in dimension 0; `dynamic` defaults to false. With `useStreaming` it exists only within `streamingDistance` metres (300 by default) of the local player. With `noOffset` GTA places it with CREATE_OBJECT_NO_OFFSET and moves it with SET_ENTITY_COORDS_NO_OFFSET: pos is the model's origin, without the offset GTA would add. */
    constructor(model: number | string, pos: Vector3Like, rot?: Vector3Like, noOffset?: boolean, dynamic?: boolean, useStreaming?: boolean, streamingDistance?: number);
    /** Every LocalObject not destroyed, of every resource; a new array on each read. */
    static readonly all: LocalObject[];
    /** The objects GTA placed itself (the map’s and its fragments’); [] without a synchronous native. */
    static readonly allWorld: readonly LocalObject[];
    /** How many objects LocalObject.all holds. */
    static readonly count: number;
    /** The LocalObject not destroyed with this id, given as its negative id or as the number without the sign (-3 or 3); null for none. */
    static getByID(id: number): LocalObject | null;
    /** Always null. A local entity has no server ID. Use `LocalObject.getByID(id)`. */
    static getByRemoteID(remoteId: number): null;
    /** The LocalObject not destroyed whose GTA handle this is; null for 0 or below and for none. */
    static getByScriptID(scriptID: number): LocalObject | null;
    /** Activates physics of its GTA object on this client (ACTIVATE_PHYSICS), at once or once it is created. */
    activatePhysics(): void;
    /** Its alpha 0–255, 255 at creation; assigning truncates and clamps the number (a non-number counts as 0) and applies it in this client's GTA (SET_ENTITY_ALPHA), at once or when it is created. It stays when frozen, collision or visible change; a hidden object is drawn with 0. */
    alpha: number;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** The same as attachTo: attaches its GTA entity to a bone of another entity (an object with scriptID, or a GTA handle) on this client with ATTACH_ENTITY_TO_ENTITY, the rotation in radians (GTA gets degrees); resolves false when either has no GTA entity here. */
    attachToEntity(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Its own collision setting, true at creation; assigning applies it in this client's GTA (SET_ENTITY_COLLISION), at once or when it is created. setCollision does not change it. */
    collision: boolean;
    /** Removes the key from its own data (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Rejects pending `waitForSpawn` calls. For spawned entities, `gameEntityDestroy` precedes `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** Its dimension, 0 by default; it exists in GTA only while the local player's dimension sees it: the same one, every one at -2147483648, and 0 also from a negative dimension. Assigning a finite number (anything else sets 0) creates or deletes its GTA entity at once to match. A map's object (isWorldObject) is in every dimension: assigning one changes nothing in GTA. */
    dimension: number;
    /** Whether it was made dynamic (the constructor's dynamic flag), applied with SET_ENTITY_DYNAMIC when its GTA object is created. */
    readonly dynamic: boolean;
    /** The same as valid: true until destroy(), whether its GTA entity exists or not. */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Sets frozen (the same as assigning it) and, when it has a GTA entity, freezes (true) or releases it on this client with FREEZE_ENTITY_POSITION; resolves true once GTA ran it, false without a GTA entity yet (frozen applies at its creation) or when GTA refused. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Its own frozen setting, false at creation as GTA makes it (one that is not dynamic stays put); assigning applies it in this client's GTA (FREEZE_ENTITY_POSITION), at once or when it is created. freezePosition does not change it. */
    frozen: boolean;
    /** The value setMeta stored under the key on it, a copy; undefined for none. Its own data on this client, kept until destroy(). */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of its own data (setMeta). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Its speed in m/s asked of GTA (GET_ENTITY_SPEED); null when it has no GTA entity yet or the game did not answer within 150 ms. */
    getSpeedAsync(): Promise<number | null>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaDataKeys(): string[];
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaKeys(): string[];
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** Always undefined: a local entity is this client's own and has no synced data. */
    getVariable(key: string): undefined;
    /** Whether gravity acts on it, true by default; assigning applies it in this client's GTA (SET_ENTITY_HAS_GRAVITY), at once or when it is created. */
    hasGravity: boolean;
    /** Whether its own data (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMetaData(key: string): boolean;
    /** Always false: a local entity is this client's own and has no synced data. */
    hasVariable(key: string): boolean;
    /** Its negative id (-1, -2 ...), unique among this client's local entities; its class's getByID finds it. */
    readonly id: number;
    /** The same as collision. */
    readonly isCollisionEnabled: boolean;
    /** Asks GTA whether it is dead (IS_ENTITY_DEAD); null when it has no GTA entity yet or the game did not answer within 150 ms. */
    isDeadAsync(): Promise<boolean | null>;
    /** Always false: this client made it. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isSpawned: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isStreamedIn: boolean;
    /** Whether it is a WeaponObject; false on any other LocalObject. */
    readonly isWeaponObject: boolean;
    /** True on an object GTA placed itself, as Utils.getClosestWorldObject gives it; false on one a script made. */
    readonly isWorldObject: boolean;
    /** Its LOD distance, 100 by default; assigning truncates and clamps to 0–65535 (a non-number counts as 0) and applies it in this client's GTA (SET_ENTITY_LOD_DIST), at once or when it is created. */
    lodDistance: number;
    /** A new plain object of its own data (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomEntityMeta>;
    /** Its model hash; assigning a name or hash (0, the same model or a destroyed entity is ignored) deletes its GTA entity (gameEntityDestroy) and creates it again with the new model. */
    get model(): number;
    set model(value: string | number);
    /** null: a local entity has no network owner. */
    readonly netOwner: null;
    /** The noOffset the object was made with: true puts the model's origin at pos, false the bottom of the model. */
    noOffset: boolean;
    /** Places its GTA object on the ground on this client (PLACE_OBJECT_ON_GROUND_PROPERLY), at once or once it is created; the pos property does not change. */
    placeOnGroundProperly(): void;
    /** Copy of the current or last known position. Assign individual components to move the entity locally. This rechecks streaming and can create or remove the GTA entity. */
    get pos(): Vector3Like;
    set pos(value: Partial<Vector3Like>);
    /** The same as frozen; assigning sets frozen. */
    positionFrozen: boolean;
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteId: 0;
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteID: 0;
    /** Sets alpha to 255. */
    resetAlpha(): void;
    /** Its rotation in radians (z is the heading), a copy on each read: as its GTA entity is turned now (GET_ENTITY_ROTATION), the last known while it has none. Assigning sets the given components and turns its GTA entity on this client. */
    get rot(): Vector3Like;
    set rot(value: Partial<Vector3Like>);
    /** The size this game draws it at, 1 for GTA's own. Assigning sizes its GTA object around its origin: 0.1 to 10, else a RangeError; while it has no GTA object nothing is sized and a warning is logged. Only the drawing changes: natives and scripts read its position and matrix as at size 1. */
    scale: number;
    /** Its GTA handle on this client; 0 until it is created, while it is out of streaming range or in another dimension, and after destroy(). */
    readonly scriptID: number;
    /** Sets alpha (0–255, a whole number; the same as assigning it) and, when it has a GTA entity, applies it with SET_ENTITY_ALPHA (skin as given); resolves true once GTA ran it, false without a GTA entity yet (alpha applies at its creation) or when GTA refused. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Stores collision for spawning and applies it to the current GTA entity. `keepPhysics` defaults to true. Resolves false if the entity is missing or GTA rejects the change. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores a copy of the value under the key on it and fires metaChange; an object given alone sets each of its entries. Its own data on this client, kept until destroy(). */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Sets pos (the same as assigning it, so streaming and a re-creation use the new place) and, when it has a GTA entity, moves it on this client with SET_ENTITY_COORDS; resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Sets rot (the same as assigning it, so a re-creation keeps it) and, when it has a GTA entity, turns it on this client with SET_ENTITY_ROTATION (radians; GTA gets degrees); resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Sets visible (the same as assigning it) and, when it has a GTA entity, shows or hides it with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false without a GTA entity yet (visible applies at its creation) or when GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly streamed: boolean;
    /** The distance in metres within which it exists in GTA while useStreaming is true; given to the constructor, 300 by default, at least 1. */
    readonly streamingDistance: number;
    /** An empty object: the server syncs no data to an entity this client made. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomEntityStreamSyncedMeta>;
    /** Its texture variation (tint index), 0 by default; assigning truncates (a negative or non-number counts as 0) and applies it in this client's GTA (SET_OBJECT_TINT_INDEX), at once or when it is created. */
    textureVariation: number;
    /** Sets collision to toggle. toggleCollision(toggle, keepPhysics) also sets SET_ENTITY_COLLISION's keepPhysics; until a script gives it, keepPhysics follows collision. */
    toggleCollision(toggle: boolean, keepPhysics?: boolean): void;
    /** Always 19 (BaseObjectType.LocalObject). It is still an Object: instanceof Object is true. */
    readonly type: number;
    /** Given to the constructor: true makes it exist in GTA only within streamingDistance of the local player (checked whenever the local player's state changes); false, while the local player is in its dimension. */
    readonly useStreaming: boolean;
    /** True until destroy(). */
    readonly valid: boolean;
    /** Its own visibility, true at creation; assigning shows or hides its GTA entity on this client, at once or when it is created (hiding also sets its alpha to 0, showing to 255). setVisible does not change it. */
    visible: boolean;
    /** Resolves when the GTA entity exists. Rejects on destruction, `localEntityFailed` or timeout (default 2000 ms, minimum 1 ms). After a spawn failure, retries require a new spawn request. */
    waitForSpawn(timeout?: number): Promise<void>;
}

export class LocalPed {
    /** Creates a local ped only for this client, an instance of Ped, from a model hash or name, not frozen, turned to `rot.z` radians; after a dimension `rot` may be a heading number in radians. A number as the second argument is its dimension; without it the ped is in dimension 0 and every later argument moves up one. With `useStreaming` it exists only within `streamingDistance` metres (300 by default) of the local player. */
    constructor(model: number | string, dimension: number, pos: Vector3Like, rot?: Vector3Like | number, useStreaming?: boolean, streamingDistance?: number);
    constructor(model: number | string, pos: Vector3Like, rot?: Vector3Like, useStreaming?: boolean, streamingDistance?: number);
    /** Every LocalPed not destroyed, of every resource; a new array on each read. */
    static readonly all: LocalPed[];
    /** How many peds LocalPed.all holds. */
    static readonly count: number;
    /** The LocalPed not destroyed with this id, given as its negative id or as the number without the sign (-3 or 3); null for none. */
    static getByID(id: number): LocalPed | null;
    /** Always null. A local entity has no server ID. Use `LocalPed.getByID(id)`. */
    static getByRemoteID(remoteId: number): null;
    /** The LocalPed not destroyed whose GTA handle this is; null for 0 or below and for none. */
    static getByScriptID(scriptID: number): LocalPed | null;
    /** Its armour as its GTA ped has it now (GET_PED_ARMOUR); 0 while it has no GTA ped. */
    readonly armour: number;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Visual front-to-back multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyDepth: number;
    /** Body shape on supported freemode models, 0.85–1.15. Defaults to 1. Independent of width and depth. Only affects this client. Wait for the ped to spawn. */
    bodyShape: number;
    /** Visual width multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyWidth: number;
    /** Its own collision setting, true at creation; assigning applies it in this client's GTA (SET_ENTITY_COLLISION), at once or when it is created. setCollision does not change it. */
    collision: boolean;
    /** The hash of the weapon its GTA ped holds (GET_SELECTED_PED_WEAPON), unsigned; 0 while it has no GTA ped. */
    readonly currentWeapon: number;
    /** Removes the key from its own data (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Rejects pending `waitForSpawn` calls. For spawned entities, `gameEntityDestroy` precedes `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** Its dimension, 0 by default; it exists in GTA only while the local player's dimension sees it: the same one, every one at -2147483648, and 0 also from a negative dimension. Assigning a finite number (anything else sets 0) creates or deletes its GTA entity at once to match. */
    dimension: number;
    /** The same as valid: true until destroy(), whether its GTA entity exists or not. */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Sets frozen (the same as assigning it) and, when it has a GTA entity, freezes (true) or releases it on this client with FREEZE_ENTITY_POSITION; resolves true once GTA ran it, false without a GTA entity yet (frozen applies at its creation) or when GTA refused. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Its own frozen setting, false at creation as GTA makes it; assigning applies it in this client's GTA (FREEZE_ENTITY_POSITION), at once or when it is created. freezePosition does not change it. */
    frozen: boolean;
    /** The value setMeta stored under the key on it, a copy; undefined for none. Its own data on this client, kept until destroy(). */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomPedMeta, K>;
    /** The keys of its own data (setMeta). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Its speed in m/s asked of GTA (GET_ENTITY_SPEED); null when it has no GTA entity yet or the game did not answer within 150 ms. */
    getSpeedAsync(): Promise<number | null>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaDataKeys(): string[];
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaKeys(): string[];
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** Always undefined: a local entity is this client's own and has no synced data. */
    getVariable(key: string): undefined;
    /** Whether its own data (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMetaData(key: string): boolean;
    /** Always false: a local entity is this client's own and has no synced data. */
    hasVariable(key: string): boolean;
    /** Its health as its GTA ped has it now (GET_ENTITY_HEALTH), as a Ped's; 0 while it has no GTA ped. */
    readonly health: number;
    /** Its negative id (-1, -2 ...), unique among this client's local entities; its class's getByID finds it. */
    readonly id: number;
    /** Asks GTA whether it is dead (IS_ENTITY_DEAD); null when it has no GTA entity yet or the game did not answer within 150 ms. */
    isDeadAsync(): Promise<boolean | null>;
    /** Always false: this client made it. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isSpawned: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isStreamedIn: boolean;
    /** Its maximum health as its GTA ped has it (GET_ENTITY_MAX_HEALTH); 0 while it has no GTA ped. */
    readonly maxHealth: number;
    /** A new plain object of its own data (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomPedMeta>;
    /** Its model hash; assigning a name or hash (0, the same model or a destroyed entity is ignored) deletes its GTA entity (gameEntityDestroy) and creates it again with the new model. */
    get model(): number;
    set model(value: string | number);
    /** null: a local entity has no network owner. */
    readonly netOwner: null;
    /** Always false: a ped takes no noOffset. */
    noOffset: boolean;
    /** Copy of the current or last known position. Assign individual components to move the entity locally. This rechecks streaming and can create or remove the GTA entity. */
    get pos(): Vector3Like;
    set pos(value: Partial<Vector3Like>);
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteId: 0;
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteID: 0;
    /** Keeps 255 as its alpha for the creation of its GTA entity and, when it has one, resets it on this client (RESET_ENTITY_ALPHA); resolves false without a GTA entity yet or when GTA refused. */
    resetAlpha(): Promise<boolean>;
    /** Its rotation in radians, a copy on each read: as its GTA entity is turned now (GET_ENTITY_ROTATION), the last known while it has none. Assigning sets the given components; its GTA ped takes only z, the heading. */
    get rot(): Vector3Like;
    set rot(value: Partial<Vector3Like>);
    /** Visual height multiplier, 0.1–10. Defaults to 1. Keeps bodyWidth, bodyDepth and bodyShape unchanged. Values outside this range throw RangeError. Wait for the ped to spawn. */
    scale: number;
    /** Its GTA handle on this client; 0 until it is created, while it is out of streaming range or in another dimension, and after destroy(). */
    readonly scriptID: number;
    /** Stores alpha for spawning and applies it locally with the `skin` flag. Alpha is an integer from 0 to 255, with non-numeric input treated as zero. Resolves false if the entity is missing or GTA rejects the change. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Sets height (0.1–10), width, depth and optional shape (0.85–1.15) together. Omitting shape resets it to 1. parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. An out-of-range value throws RangeError before any change. Collision stays unchanged. Only affects this client. Wait for the ped to spawn. */
    setBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** Stores collision for spawning and applies it to the current GTA entity. `keepPhysics` defaults to true. Resolves false if the entity is missing or GTA rejects the change. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores a copy of the value under the key on it and fires metaChange; an object given alone sets each of its entries. Its own data on this client, kept until destroy(). */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPedMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomPedMeta>): void;
    /** Sets pos (the same as assigning it, so streaming and a re-creation use the new place) and, when it has a GTA entity, moves it on this client with SET_ENTITY_COORDS; resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Sets rot (the same as assigning it, so a re-creation keeps it) and, when it has a GTA entity, turns it on this client with SET_ENTITY_ROTATION (radians; GTA gets degrees); resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Sets visible (the same as assigning it) and, when it has a GTA entity, shows or hides it with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false without a GTA entity yet (visible applies at its creation) or when GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly streamed: boolean;
    /** The distance in metres within which it exists in GTA while useStreaming is true; given to the constructor, 300 by default, at least 1. */
    readonly streamingDistance: number;
    /** An empty object: the server syncs no data to an entity this client made. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomPedStreamSyncedMeta>;
    /** Always 24 (BaseObjectType.LocalPed). It is still a Ped: instanceof Ped is true. */
    readonly type: number;
    /** Given to the constructor: true makes it exist in GTA only within streamingDistance of the local player (checked whenever the local player's state changes); false, while the local player is in its dimension. */
    readonly useStreaming: boolean;
    /** True until destroy(). */
    readonly valid: boolean;
    /** Its own visibility, true at creation; assigning shows or hides its GTA entity on this client, at once or when it is created (hiding also sets its alpha to 0, showing to 255). setVisible does not change it. */
    visible: boolean;
    /** Resolves when the GTA entity exists. Rejects on destruction, `localEntityFailed` or timeout (default 2000 ms, minimum 1 ms). After a spawn failure, retries require a new spawn request. */
    waitForSpawn(timeout?: number): Promise<void>;
}

export const LocalStorage: {
    /** Wait for `LocalStorage.ready()` first. Removes all keys from the current resource’s loaded data only. Unloaded entries may reappear. The next save persists the change. Throws outside a resource. */
    clear(): void;
    /** Wait for `LocalStorage.ready()` first. Removes the key from the current resource’s loaded data only. Unloaded entries may reappear. The next save persists the change. Throws outside a resource. */
    delete(key: string): void;
    /** Wait for `LocalStorage.ready()` first. Removes all keys from the current resource’s loaded data only. Unloaded entries may reappear. The next save persists the change. Throws outside a resource. */
    deleteAll(): void;
    /** Returns a fresh copy or `undefined` for a missing key. Until the store loads, only this session’s writes are visible. The caller supplies `T` and must validate the stored value. Throws outside a resource. */
    get<T = any>(key: string): T | undefined;
    /** Whether the calling resource's store holds the key. Before the store has loaded it warns once and sees only this session's writes; throws outside a resource's code. */
    has(key: string): boolean;
    /** True once the calling resource's store has arrived from disk; false before, outside a resource's code, and while the store cannot be read. */
    readonly isReady: boolean;
    /** Resolves true once the calling resource's store has loaded. It never rejects and keeps waiting while the store cannot be read; throws outside a resource's code. */
    ready(): Promise<boolean>;
    /** The same as `delete`. Wait for `LocalStorage.ready()` first. */
    remove(key: string): void;
    /** Returns `true` when a save request has been sent. Disk writes can still fail. A save of more than 20,000 keys, or one that would take the server's stores past 512 MB, is refused with `storage_full`. Listen for `localStorageError("saveAll", detail)`. Before loading finishes it returns `false` and defers the save. Changes are also saved on resource stop, session end and exit via the menu or F8 `quit`. */
    save(): boolean;
    /** Keeps a value in this resource until `save()` or autosave writes it. Supports primitives, arrays, plain objects, `ArrayBuffer`, `Vector2`, `Vector3` and `RGBA`. Unsupported values or nesting beyond 32 levels throw `TypeError`. Pass a typed array’s buffer. */
    set(key: string, value: unknown): void;
};

export class LocalVehicle {
    /** Creates a local vehicle only for this client, an instance of Vehicle, from a model hash or name, not frozen, rotated by `rot` in radians. A number as the second argument is its dimension; without it the vehicle is in dimension 0 and every later argument moves up one. With `useStreaming` it exists only within `streamingDistance` metres (300 by default) of the local player. */
    constructor(model: number | string, dimension: number, pos: Vector3Like, rot?: Vector3Like, useStreaming?: boolean, streamingDistance?: number);
    constructor(model: number | string, pos: Vector3Like, rot?: Vector3Like, useStreaming?: boolean, streamingDistance?: number);
    /** Every LocalVehicle not destroyed, of every resource; a new array on each read. */
    static readonly all: LocalVehicle[];
    /** How many vehicles LocalVehicle.all holds. */
    static readonly count: number;
    /** The LocalVehicle not destroyed with this id, given as its negative id or as the number without the sign (-3 or 3); null for none. */
    static getByID(id: number): LocalVehicle | null;
    /** Always null. A local entity has no server ID. Use `LocalVehicle.getByID(id)`. */
    static getByRemoteID(remoteId: number): null;
    /** The LocalVehicle not destroyed whose GTA handle this is; null for 0 or below and for none. */
    static getByScriptID(scriptID: number): LocalVehicle | null;
    /** Shows the ABS lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    absLight: boolean;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Shows the battery lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    batteryLight: boolean;
    /** Body health (GET_VEHICLE_BODY_HEALTH, 0–1000) from the state its GTA vehicle reports (about every 100 ms, when it changes); 1000 before the first report. */
    readonly bodyHealth: number;
    /** Its own collision setting, true at creation; assigning applies it in this client's GTA (SET_ENTITY_COLLISION), at once or when it is created. setCollision does not change it. */
    collision: boolean;
    /** Removes the key from its own data (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Rejects pending `waitForSpawn` calls. For spawned entities, `gameEntityDestroy` precedes `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** Its dimension, 0 by default; it exists in GTA only while the local player's dimension sees it: the same one, every one at -2147483648, and 0 also from a negative dimension. Assigning a finite number (anything else sets 0) creates or deletes its GTA entity at once to match. */
    dimension: number;
    /** Engine health (GET_VEHICLE_ENGINE_HEALTH, a whole number) from the state its GTA vehicle reports (about every 100 ms, when it changes); 1000 before the first report. */
    readonly engineHealth: number;
    /** Shows the engine lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    engineLight: boolean;
    /** Whether its engine runs (GET_IS_VEHICLE_ENGINE_RUNNING), from the state its GTA vehicle reports (about every 100 ms, when it changes); false before the first report. */
    readonly engineOn: boolean;
    /** Last reported engine temperature, or zero until available. Writes apply when the vehicle exists. Absolute values at or above 100000 are ignored. Non-finite values throw `TypeError`. */
    engineTemperature: number;
    /** The same as valid: true until destroy(), whether its GTA entity exists or not. */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Sets frozen (the same as assigning it) and, when it has a GTA entity, freezes (true) or releases it on this client with FREEZE_ENTITY_POSITION; resolves true once GTA ran it, false without a GTA entity yet (frozen applies at its creation) or when GTA refused. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Its own frozen setting, false at creation as GTA makes it; assigning applies it in this client's GTA (FREEZE_ENTITY_POSITION), at once or when it is created. freezePosition does not change it. */
    frozen: boolean;
    /** Last reported fuel level, initially zero. Writes update the empty-tank flag, including on creation. Values below zero or at least 100000 are ignored. Non-finite values throw `TypeError`. */
    fuelLevel: number;
    /** Current gear from the state its GTA vehicle reports (about every 100 ms, when it changes); assigning a number (truncated, clamped to 0–255) writes it into its GTA vehicle on this client. */
    gear: number;
    /** The value setMeta stored under the key on it, a copy; undefined for none. Its own data on this client, kept until destroy(). */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleMeta, K>;
    /** The keys of its own data (setMeta). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Resolves at once with speed. */
    getSpeedAsync(): Promise<number | null>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaDataKeys(): string[];
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaKeys(): string[];
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** Always undefined: a local entity is this client's own and has no synced data. */
    getVariable(key: string): undefined;
    /** The camber of wheel 0–7, read from its GTA vehicle's memory and reported about every 100 ms when it changes; 0 for a wheel it does not have and before the first report. */
    getWheelCamber(wheel: number): number;
    /** One bit (0..15) of the wheel’s flag word in GTA (0x10, bit 4, is a powered wheel); false without a GTA vehicle here. Wheel 0..7, else a RangeError. */
    getWheelConfigFlag(wheel: number, flag: number): boolean;
    /** One bit (0..31) of the wheel’s dynamic flag word in GTA (CWheel’s word GTA itself clears and sets as the wheel runs; bit 2 while the car is given throttle); false without a GTA vehicle here. Wheel 0..7, else a RangeError. */
    getWheelDynamicFlag(wheel: number, flag: number): boolean;
    /** The height of wheel 0–7, read from its GTA vehicle's memory and reported about every 100 ms when it changes; 0 for a wheel it does not have and before the first report. */
    getWheelHeight(wheel: number): number;
    /** The rim radius of wheel 0–7, read from its GTA vehicle's memory and reported about every 100 ms when it changes; 0 for a wheel it does not have and before the first report. */
    getWheelRimRadius(wheel: number): number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index of the surface material under wheel 0–7 from the state its GTA vehicle reports (about every 100 ms, when it changes); 0 when unknown. */
    getWheelSurfaceMaterial(wheel: number): number;
    /** The track width of wheel 0–7, read from its GTA vehicle's memory and reported about every 100 ms when it changes; 0 for a wheel it does not have and before the first report. */
    getWheelTrackWidth(wheel: number): number;
    /** The tyre radius of wheel 0–7, read from its GTA vehicle's memory and reported about every 100 ms when it changes; 0 for a wheel it does not have and before the first report. */
    getWheelTyreRadius(wheel: number): number;
    /** The tyre width of wheel 0–7, read from its GTA vehicle's memory and reported about every 100 ms when it changes; 0 for a wheel it does not have and before the first report. */
    getWheelTyreWidth(wheel: number): number;
    /** As Vehicle.handling: a new HandlingData on each read, and the first write through it gives this vehicle a handling of its own. */
    readonly handling: HandlingData;
    /** Whether its own data (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMetaData(key: string): boolean;
    /** Always false: a local entity is this client's own and has no synced data. */
    hasVariable(key: string): boolean;
    /** Its negative id (-1, -2 ...), unique among this client's local entities; its class's getByID finds it. */
    readonly id: number;
    /** Light flags from `VehicleIndicatorLights`, initially zero. Writes set both indicators and the local light bits. Accepts integers from 0 to 255, otherwise throws `RangeError`. */
    indicatorLights: number;
    /** Asks GTA whether it is dead (IS_ENTITY_DEAD); null when it has no GTA entity yet or the game did not answer within 150 ms. */
    isDeadAsync(): Promise<boolean | null>;
    /** Always false: this client made it. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isSpawned: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isStreamedIn: boolean;
    /** Door lock status (GET_VEHICLE_DOOR_LOCK_STATUS, 0–10, as VehicleLockState) from the state its GTA vehicle reports (about every 100 ms, when it changes); 0 before the first report. */
    readonly lockState: number;
    /** Its top gear, read from its GTA vehicle's memory and reported about every 100 ms when it changes; 0 before the first report or when the field could not be read. */
    readonly maxGear: number;
    /** A new plain object of its own data (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomVehicleMeta>;
    /** Its model hash; assigning a name or hash (0, the same model or a destroyed entity is ignored) deletes its GTA entity (gameEntityDestroy) and creates it again with the new model. */
    get model(): number;
    set model(value: string | number);
    /** null: a local entity has no network owner. */
    readonly netOwner: null;
    /** Always false: a vehicle takes no noOffset. */
    noOffset: boolean;
    /** Last reported oil level, initially zero. Writes apply when the vehicle exists. Values below zero or at least 100000 are ignored. Non-finite values throw `TypeError`. */
    oilLevel: number;
    /** Shows the oil lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    oilLight: boolean;
    /** Shows the petrol lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    petrolLight: boolean;
    /** Petrol tank health (GET_VEHICLE_PETROL_TANK_HEALTH, a whole number) from the state its GTA vehicle reports (about every 100 ms, when it changes); 1000 before the first report. */
    readonly petrolTankHealth: number;
    /** Copy of the current or last known position. Assign individual components to move the entity locally. This rechecks streaming and can create or remove the GTA entity. */
    get pos(): Vector3Like;
    set pos(value: Partial<Vector3Like>);
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteId: 0;
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteID: 0;
    /** Keeps 255 as its alpha for the creation of its GTA entity and, when it has one, resets it on this client (RESET_ENTITY_ALPHA); resolves false without a GTA entity yet or when GTA refused. */
    resetAlpha(): Promise<boolean>;
    /** The dashboard lamps back to GTA’s own: what a script set on this vehicle is dropped. */
    resetDashboardLights(): void;
    /** Its rotation in radians (z is the heading), a copy on each read: as its GTA entity is turned now (GET_ENTITY_ROTATION), the last known while it has none. Assigning sets the given components and turns its GTA entity on this client. */
    get rot(): Vector3Like;
    set rot(value: Partial<Vector3Like>);
    /** Engine revs 0–1 from the state its GTA vehicle reports (about every 100 ms, when it changes); assigning a number (clamped to 0–1) writes it into its GTA vehicle on this client. */
    rpm: number;
    /** Its GTA handle on this client; 0 until it is created, while it is out of streaming range or in another dimension, and after destroy(). */
    readonly scriptID: number;
    /** Its seats including the driver's (GET_VEHICLE_MAX_NUMBER_OF_PASSENGERS + 1) from the state its GTA vehicle reports (about every 100 ms, when it changes); 0 before the first report. */
    readonly seatCount: number;
    /** Stores alpha for spawning and applies it locally with the `skin` flag. Alpha is an integer from 0 to 255, with non-numeric input treated as zero. Resolves false if the entity is missing or GTA rejects the change. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Burnout mode: while it is on, accelerating spins the driven wheels with the others braked, and the vehicle stays where it is; false gives the wheels back. It takes effect in the game that simulates the vehicle, the driver's; nothing before it is spawned. Anything but true or false throws a TypeError. */
    setBurnout(toggle: boolean): void;
    /** Stores collision for spawning and applies it to the current GTA entity. `keepPhysics` defaults to true. Resolves false if the entity is missing or GTA rejects the change. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores a copy of the value under the key on it and fires metaChange; an object given alone sets each of its entries. Its own data on this client, kept until destroy(). */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomVehicleMeta>): void;
    /** Sets pos (the same as assigning it, so streaming and a re-creation use the new place) and, when it has a GTA entity, moves it on this client with SET_ENTITY_COORDS; resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Sets rot (the same as assigning it, so a re-creation keeps it) and, when it has a GTA entity, turns it on this client with SET_ENTITY_ROTATION (radians; GTA gets degrees); resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Sets its gears up again from its handling, as GTA does when it makes the vehicle (MODIFY_VEHICLE_TOP_SPEED with 0, which also drops a top speed change made with that native); nothing before it is spawned. */
    setupTransmission(): void;
    /** Sets visible (the same as assigning it) and, when it has a GTA entity, shows or hides it with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false without a GTA entity yet (visible applies at its creation) or when GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Stores the camber of wheel 0–7 and writes it into its GTA vehicle on this client, at once or once it is created; ignored for a wheel outside 0–7 or a value that is not finite or beyond ±100. The next reported state reads it back from GTA. */
    setWheelCamber(wheel: number, value: number): void;
    /** Sets or clears one bit (0..15) of the wheel’s flag word in this client’s GTA vehicle, the other bits kept. Wheel 0..7, else a RangeError. */
    setWheelConfigFlag(wheel: number, flag: number, value: boolean): void;
    /** Sets or clears one bit (0..31) of the wheel’s dynamic flag word in this client’s GTA vehicle, the other bits kept; GTA may set the bit anew on the wheel’s next step. Wheel 0..7, else a RangeError. */
    setWheelDynamicFlag(wheel: number, flag: number, value: boolean): void;
    /** Stores the height of wheel 0–7 and writes it into its GTA vehicle on this client, at once or once it is created; ignored for a wheel outside 0–7 or a value that is not finite or beyond ±100. The next reported state reads it back from GTA. */
    setWheelHeight(wheel: number, value: number): void;
    /** Stores the rim radius of wheel 0–7 and writes it into its GTA vehicle on this client, at once or once it is created; ignored for a wheel outside 0–7 or a value that is not finite or beyond ±100. The next reported state reads it back from GTA. */
    setWheelRimRadius(wheel: number, value: number): void;
    /** Stores the track width of wheel 0–7 and writes it into its GTA vehicle on this client, at once or once it is created; ignored for a wheel outside 0–7 or a value that is not finite or beyond ±100. The next reported state reads it back from GTA. */
    setWheelTrackWidth(wheel: number, value: number): void;
    /** Stores the tyre radius of wheel 0–7 and writes it into its GTA vehicle on this client, at once or once it is created; ignored for a wheel outside 0–7 or a value that is not finite or beyond ±100. The next reported state reads it back from GTA. */
    setWheelTyreRadius(wheel: number, value: number): void;
    /** Stores the tyre width of wheel 0–7 and writes it into its GTA vehicle on this client, at once or once it is created; ignored for a wheel outside 0–7 or a value that is not finite or beyond ±100. The next reported state reads it back from GTA. */
    setWheelTyreWidth(wheel: number, value: number): void;
    /** Mean wheel speed in m/s, negative in reverse. Wheelspin or locking may make this differ from vehicle speed. Returns zero without a local vehicle, wheels or readable wheel data. */
    readonly speed: number;
    /** Its velocity in m/s, a copy of what is reported with its state (about every 100 ms, when it changes); {0,0,0} before the first report. */
    readonly speedVector: Vector3Like;
    /** Steering angle in degrees from the state its GTA vehicle reports (about every 100 ms, when it changes); 0 before the first report. Assigning a finite number of degrees (clamped to -180..180; else a TypeError) writes it into its GTA vehicle, once it exists; GTA steers it back unless the engine is off and the write is repeated every tick. */
    get steeringAngle(): number;
    set steeringAngle(value: number);
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly streamed: boolean;
    /** The distance in metres within which it exists in GTA while useStreaming is true; given to the constructor, 300 by default, at least 1. */
    readonly streamingDistance: number;
    /** An empty object: the server syncs no data to an entity this client made. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomVehicleStreamSyncedMeta>;
    /** Last reported suspension height, initially zero. Writes apply when the vehicle exists. Values outside −100 to 100 are ignored. Non-finite values throw `TypeError`. */
    suspensionHeight: number;
    /** Always 25 (BaseObjectType.LocalVehicle). It is still a Vehicle: instanceof Vehicle is true. */
    readonly type: number;
    /** Given to the constructor: true makes it exist in GTA only within streamingDistance of the local player (checked whenever the local player's state changes); false, while the local player is in its dimension. */
    readonly useStreaming: boolean;
    /** True until destroy(). */
    readonly valid: boolean;
    /** Its own visibility, true at creation; assigning shows or hides its GTA entity on this client, at once or when it is created (hiding also sets its alpha to 0, showing to 255). setVisible does not change it. */
    visible: boolean;
    /** Resolves when the GTA entity exists. Rejects on destruction, `localEntityFailed` or timeout (default 2000 ms, minimum 1 ms). After a spawn failure, retries require a new spawn request. */
    waitForSpawn(timeout?: number): Promise<void>;
    /** How many wheels it has (at most 8) from the state its GTA vehicle reports (about every 100 ms, when it changes); 0 before the first report. A setWheel… call does not change it, and once it is known one for a wheel past it is not sent. */
    readonly wheelsCount: number;
}

export const Locale: {
    readonly Arabic: "ar";
    readonly Belarusian: "by";
    readonly BrazilianPortuguese: "pt_br";
    readonly ChineseSimplified: "zh_cn";
    readonly ChineseTraditional: "zh_tw";
    readonly Czech: "cz";
    readonly English: "en";
    readonly Farsi: "fa";
    readonly French: "fr";
    readonly German: "de";
    readonly Hebrew: "he";
    readonly Hindi: "in_hd";
    readonly Hungarian: "hu";
    readonly Indonesian: "id";
    readonly Italian: "it";
    readonly Latvian: "lv";
    readonly Lithuanian: "lt";
    readonly Malayalam: "in_ml";
    readonly NorwegianBokmal: "nb_no";
    readonly NorwegianNynorsk: "nn_no";
    readonly Polish: "pl";
    readonly Portugese: "pt";
    readonly Romanian: "ro";
    readonly Russian: "ru";
    readonly Serbian: "rs";
    readonly Slovak: "sk";
    readonly Spanish: "es";
    readonly Tamil: "in_tm";
    readonly Telugu: "in_tl";
    readonly Thai: "th";
    readonly Turkish: "tr";
    readonly Ukrainian: "ua";
};

export const MValue: {
    /** Wraps the result of `Boolean(value)`. */
    bool(value: unknown): { t: "bool"; v: boolean };
    /** Wraps a buffer, the bytes of a view or the UTF-8 bytes of a string. The wrapper stores Base64. `MValue.to` returns an `ArrayBuffer`. */
    byteArray(data: string | ArrayBufferLike | ArrayBufferView): { t: "bytes"; v: string };
    /** Wraps the object as a dictionary. The wrapper holds the original object. */
    dict<T extends object>(object: T): { t: "dict"; v: T & Record<string, any> };
    /** A 64-bit float argument, also for a whole number (which from would send as an integer). */
    double(value: number): { t: "double"; v: number };
    /** A reference to a server object by the server's entity type (0 player, 1 vehicle, 2 ped, 3 object, 20 virtual entity) and id; the server reads it as its own object. */
    entity(entityType: number, id: number): { t: "entity"; entityType: number; id: number };
    /** Encodes a value for the server. Buffers and their views become byte arrays. A recognized wrapper keeps its tag. Lists and dictionaries also encode their contents. */
    from(value: unknown): { t: string; [field: string]: any };
    /** A signed integer argument: the value truncated to a whole number within ±(2^53 - 1); a value that is not a finite number gives 0. */
    int(value: number): { t: "int"; v: number };
    /** Wraps the arguments in their original order. */
    list<T extends unknown[]>(...items: T): { t: "list"; v: [...T, ...any[]] };
    /** A nil argument for emitServer, emitServerUnreliable or callServer, as null and undefined are sent. */
    nil(): { t: "nil" };
    /** An RGBA argument; each component is taken modulo 256 (256 is 0, -1 is 255), and a defaults to 255. */
    rgba(r: number, g: number, b: number, a?: number): { t: "rgba"; r: number; g: number; b: number; a: number };
    /** Wraps the result of `String(value)`. */
    string(value: unknown): { t: "string"; v: string };
    /** Unwraps a typed value. Bytes become an `ArrayBuffer`, nil becomes `null` and an entity reference resolves to a client object or `null`. Lists and dictionaries unwrap their values recursively. Extra fields make a wrapper an ordinary object. */
    to<T>(value: T): MValueResult<T>;
    /** An unsigned integer argument: as int, with a negative value as 0. */
    uint(value: number): { t: "uint"; v: number };
    /** A Vector3 argument; each component is sent as a 32-bit float. */
    vector3(x: number, y: number, z: number): { t: "vector3"; x: number; y: number; z: number };
};

export class MapZoomData {
    /** Creates the zoom data of one of GTA's nine levels, by name or number, as MapZoomData.get does: its fields read and write that level in GTA's zoom data, and reset() gives GTA's values back. Throws an Error for another name or number. */
    private constructor(zoomDataId: "ZOOM_LEVEL_0" | "ZOOM_LEVEL_1" | "ZOOM_LEVEL_2" | "ZOOM_LEVEL_3" | "ZOOM_LEVEL_4" | "ZOOM_LEVEL_GOLF_COURSE" | "ZOOM_LEVEL_INTERIOR" | "ZOOM_LEVEL_GALLERY" | "ZOOM_LEVEL_GALLERY_MAXIMIZE" | number);
    /** A MapZoomData for one of GTA's nine pause-map zoom levels, by name or by its place in this list: ZOOM_LEVEL_0..ZOOM_LEVEL_4 (0..4), ZOOM_LEVEL_GOLF_COURSE (5), ZOOM_LEVEL_INTERIOR (6), ZOOM_LEVEL_GALLERY (7), ZOOM_LEVEL_GALLERY_MAXIMIZE (8). Throws an Error for another name or number. */
    static get(zoomData: "ZOOM_LEVEL_0" | "ZOOM_LEVEL_1" | "ZOOM_LEVEL_2" | "ZOOM_LEVEL_3" | "ZOOM_LEVEL_4" | "ZOOM_LEVEL_GOLF_COURSE" | "ZOOM_LEVEL_INTERIOR" | "ZOOM_LEVEL_GALLERY" | "ZOOM_LEVEL_GALLERY_MAXIMIZE" | number): MapZoomData;
    /** Gives every level GTA's own values back and forgets every value scripts set, saved ones too. */
    static resetAll(): void;
    /** Pause map scroll speed at this zoom level. Reads the current GTA value, falling back to the saved setting or the default. Changes are saved for this server. Use `reset` or `resetAll` to restore the game settings. */
    fScrollSpeed: number;
    /** Pause map scale at this zoom level. Reads the current GTA value, falling back to the saved setting or the default. Changes are saved for this server. Use `reset` or `resetAll` to restore the game settings. */
    fZoomScale: number;
    /** Pause map zoom speed at this zoom level. Reads the current GTA value, falling back to the saved setting or the default. Changes are saved for this server. Use `reset` or `resetAll` to restore the game settings. */
    fZoomSpeed: number;
    /** Gives this level GTA's own values back and forgets the values scripts set for it, saved ones too. */
    reset(): void;
    /** Horizontal tile count at this zoom level. Reads the current GTA value, falling back to the saved setting or the default. Changes are saved for this server. Use `reset` or `resetAll` to restore the game settings. */
    vTilesX: number;
    /** Vertical tile count at this zoom level. Reads the current GTA value, falling back to the saved setting or the default. Changes are saved for this server. Use `reset` or `resetAll` to restore the game settings. */
    vTilesY: number;
}

export class Marker {
    /** Creates a marker that this client alone draws every frame, in dimension 0, with scale 1 and colour 255, 255, 255, 255 by default (channels clamped to 0–255). It shows at any distance unless `useStreaming` is `true`, then within `streamingDistance` metres (300 by default). */
    constructor(type: number, position: Vector3Like, color?: { r: number; g: number; b: number; a?: number }, useStreaming?: boolean, streamingDistance?: number);
    /** The server's markers this client has, as plain objects with fewer members (drawn within their streamingDistance, without spinning or bobbing; assigning their pos, dimension, markerType, scale, rot, dir, color, visible or faceCamera changes them for this client only), then the local markers of every resource. A new array on each read. */
    static readonly all: Array<Marker | { type: 22; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; markerType: number; scale: Vector3Like; rot: Vector3Like; dir: Vector3Like; color: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; streamingDistance: number; rotate: false; bobUpAndDown: false; isGlobal: boolean; target: Player | null; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many markers Marker.all holds. */
    static readonly count: number;
    /** A local marker by its id (negative), else the server's by its id; null for none. */
    static get(id: number): Marker | { type: 22; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; markerType: number; scale: Vector3Like; rot: Vector3Like; dir: Vector3Like; color: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; streamingDistance: number; rotate: false; bobUpAndDown: false; isGlobal: boolean; target: Player | null; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as Marker.get. */
    static getByID(id: number): Marker | { type: 22; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; markerType: number; scale: Vector3Like; rot: Vector3Like; dir: Vector3Like; color: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; streamingDistance: number; rotate: false; bobUpAndDown: false; isGlobal: boolean; target: Player | null; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's marker with that id, as a plain object; null for none (local markers are not searched). */
    static getByRemoteID(id: number): { type: 22; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; markerType: number; scale: Vector3Like; rot: Vector3Like; dir: Vector3Like; color: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; streamingDistance: number; rotate: false; bobUpAndDown: false; isGlobal: boolean; target: Player | null; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Bobs the marker up and down (DRAW_MARKER), false by default. The server's markers read false: the client draws them without bobbing. */
    bobUpAndDown: boolean;
    /** Colour, each component clamped to 0..255 and truncated; on assigning a missing r, g or b becomes 0 and a missing a 255, white by default. On the server's marker, assigning recolours it for this client only (a missing component kept, unclamped). */
    get color(): { r: number; g: number; b: number; a: number };
    set color(value: { r?: number; g?: number; b?: number; a?: number });
    /** Call `destroy()` only while `valid` is true. Repeating the call throws "Invalid base object". Only `id` and `valid` remain readable. Removal fires `baseObjectRemove`. Only the server removes its own objects. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it is drawn in: the local player's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated. On the server's marker, assigning moves it for this client only. */
    dimension: number;
    /** Direction vector passed to DRAW_MARKER, a copy, {0, 0, 0} by default; on assigning a missing or non-numeric component keeps its value. On the server's marker, assigning changes it for this client only. */
    get dir(): Vector3Like;
    set dir(value: Partial<Vector3Like>);
    /** DRAW_MARKER’s drawOnEnts: drawn on entities too; false by default. */
    drawOnEnts: boolean;
    /** Turns the marker to face the camera, false by default. On the server's marker, assigning changes it for this client only. */
    faceCamera: boolean;
    /** A local marker's id is negative and unique on this client; the server's markers have the server's id. */
    readonly id: number;
    /** True when no target player is set: always for a local marker, which only this client draws; on the server's marker, false when the server made it for a target (target then names that player). */
    readonly isGlobal: boolean;
    /** False for a local marker; the server's markers read true. */
    readonly isRemote: boolean;
    /** The marker is eligible for drawing when it is valid, visible and in the local dimension. Streaming also checks the distance. For server markers, 0 means no distance limit and only the nearest 96 eligible markers are drawn per frame. */
    readonly isStreamedIn: boolean;
    /** Marker type (MarkerType), truncated, drawn with DRAW_MARKER every frame. On the server's marker, assigning changes it for this client only (sent as markerType). */
    markerType: number;
    /** DRAW_MARKER’s p19 (its rotation order), 2 by default, as the marker was always drawn. */
    p19: number;
    /** Where it is drawn, a copy; on assigning a missing or non-numeric component keeps its value. On the server's marker, assigning moves it for this client only, a missing component becoming 0. */
    get pos(): Vector3Like;
    set pos(value: Partial<Vector3Like>);
    /** The server's id of a marker of the server; 0 for one this client made. */
    readonly remoteId: number;
    /** 0 for a local marker; the server's markers read their id, as remoteId. */
    readonly remoteID: number;
    /** Rotation in degrees passed to DRAW_MARKER, a copy, {0, 0, 0} by default; on assigning a missing or non-numeric component keeps its value. On the server's marker, assigning changes it for this client only. */
    get rot(): Vector3Like;
    set rot(value: Partial<Vector3Like>);
    /** Spins the marker (DRAW_MARKER), false by default. The server's markers read false: the client draws them without spinning. */
    rotate: boolean;
    /** Size on each axis, a copy, {1, 1, 1} by default for a local marker; on assigning a missing or non-numeric component keeps its value. On the server's marker, assigning changes it for this client only. */
    get scale(): Vector3Like;
    set scale(value: Partial<Vector3Like>);
    /** 0 for a marker made without streaming (drawn at any distance); with streaming, the distance from the local player within which it is drawn: as given, at least 1, 300 by default. The server's marker: the distance the server gave it, 300 by default, 0 for any distance. */
    readonly streamingDistance: number;
    /** Always null for a local marker; the server's markers return the player they were made for, or null. */
    readonly target: null;
    /** DRAW_MARKER’s texture dictionary; undefined (the default) or "" draws none. */
    textureDict: string | undefined;
    /** DRAW_MARKER’s texture name; undefined (the default) or "" draws none. */
    textureName: string | undefined;
    /** BaseObjectType.Marker (22). */
    readonly type: 22;
    /** True until destroy() or the stop of its resource. The server's markers are valid while this client keeps them. */
    readonly valid: boolean;
    /** Whether it is drawn, true by default. On the server's marker, assigning hides it for this client only. */
    visible: boolean;
}

export const MarkerType: {
    readonly MarkerArrow: 2;
    readonly MarkerArrowFlat: 3;
    readonly MarkerBeast: 31;
    readonly MarkerBikeLogo1: 8;
    readonly MarkerBikeLogo2: 9;
    readonly MarkerBoxes: 43;
    readonly MarkerChevron1: 20;
    readonly MarkerChevron2: 21;
    readonly MarkerChevron3: 22;
    readonly MarkerCone: 0;
    readonly MarkerCylinder: 1;
    readonly MarkerFlag: 4;
    readonly MarkerHalo: 25;
    readonly MarkerHaloPoint: 26;
    readonly MarkerHaloRotate: 27;
    readonly MarkerLap: 24;
    readonly MarkerLines: 30;
    readonly MarkerMoney: 29;
    readonly MarkerNum0: 10;
    readonly MarkerNum1: 11;
    readonly MarkerNum2: 12;
    readonly MarkerNum3: 13;
    readonly MarkerNum4: 14;
    readonly MarkerNum5: 15;
    readonly MarkerNum6: 16;
    readonly MarkerNum7: 17;
    readonly MarkerNum8: 18;
    readonly MarkerNum9: 19;
    readonly MarkerPitLane: 44;
    readonly MarkerPlane: 7;
    readonly MarkerQuestionMark: 32;
    readonly MarkerRing: 6;
    readonly MarkerRingFlag: 5;
    readonly MarkerRingFlat: 23;
    readonly MarkerSphere: 28;
    readonly MarkerTransformBike: 37;
    readonly MarkerTransformBoat: 35;
    readonly MarkerTransformCar: 36;
    readonly MarkerTransformHelicopter: 34;
    readonly MarkerTransformParachute: 40;
    readonly MarkerTransformPlane: 33;
    readonly MarkerTransformPushBike: 38;
    readonly MarkerTransformThruster: 41;
    readonly MarkerTransformTruck: 39;
    readonly MarkerWarp: 42;
};

export class MemoryBuffer {
    /** A byte buffer of 0..1024 bytes. Reads use little-endian byte order. free() clears the bytes and invalidates the storage. */
    constructor(size: number);
    /** The signed 8-bit integer at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    byte(offset: number): number | null;
    /** The bytes themselves: writing into the array changes the buffer. null after free(). */
    readonly data: Uint8Array | null;
    /** The little-endian 64-bit float at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    double(offset: number): number | null;
    /** The little-endian 32-bit float at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    float(offset: number): number | null;
    /** Zeroes the bytes and lets them go: data and every read return null afterwards. True the first time, false when already freed. */
    free(): boolean;
    /** The little-endian signed 32-bit integer at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    int(offset: number): number | null;
    /** The little-endian signed 64-bit integer at offset, as a BigInt; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    long(offset: number): bigint | null;
    /** The little-endian signed 16-bit integer at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    short(offset: number): number | null;
    /** The size in bytes given to the constructor (0..1024); free() does not change it. */
    readonly size: number;
    /** length bytes from offset decoded as UTF-8 up to the first zero byte (invalid bytes as U+FFFD); null after free(). A negative or fractional offset or length, or a range past the end, throws a RangeError. */
    string(offset: number, length: number): string | null;
    /** The unsigned 8-bit integer at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    ubyte(offset: number): number | null;
    /** The little-endian unsigned 32-bit integer at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    uint(offset: number): number | null;
    /** The little-endian unsigned 64-bit integer at offset, as a BigInt; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    ulong(offset: number): bigint | null;
    /** The little-endian unsigned 16-bit integer at offset; null after free(). A negative or fractional offset, or one that reads past the end, throws a RangeError. */
    ushort(offset: number): number | null;
}

export const ModelType: {
    readonly AmphibiousAutomobile: 7;
    readonly AmphibiousQuadBike: 8;
    readonly Autogyro: 11;
    readonly Automobile: 2;
    readonly Bike: 12;
    readonly Blimp: 10;
    readonly Bmx: 13;
    readonly Boat: 14;
    readonly Heli: 9;
    readonly Invalid: 0;
    readonly Object: 17;
    readonly Ped: 1;
    readonly Plane: 3;
    readonly QuadBike: 5;
    readonly Submarine: 16;
    readonly SubmarineCar: 6;
    readonly Trailer: 4;
    readonly Train: 15;
};

export class Object {
    private constructor();
    /** The server's objects this client knows (old path), streamed in or not, as new objects on each read; LocalObjects are not included. */
    static readonly all: Object[];
    /** The number of Object.all. */
    static readonly count: number;
    /** The server's object with this id; null when this client does not know it. */
    static get(id: number): Object | null;
    /** The same as Object.get. */
    static getByID(id: number): Object | null;
    /** The same as Object.get: on the client the remote id is the server id. */
    static getByRemoteID(id: number): Object | null;
    /** The object with this GTA handle: a server object streamed to this client or a LocalObject this client made; null for any other handle. */
    static getByScriptID(scriptID: number): Object | LocalObject | null;
    /** Those of Object.all whose isStreamedIn is true: the server streams them to this client. */
    static readonly streamedIn: Object[];
    /** Alpha 0–255: GET_ENTITY_ALPHA of its GTA object by the newest snapshot while it is streamed in, else the alpha the server set (255 by default). */
    readonly alpha: number;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Whether the server has its collision on, by the newest snapshot; true when the server sent none. */
    readonly collision: boolean;
    /** Removes the key from this client's own data on it (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Drops the key from this client's copy of its stream-synced data (setStreamSyncedMeta on the server), without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteStreamSyncedMetaData(key: string): void;
    /** Drops the key from this client's copy of its synced data (setSyncedMeta on the server), without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteSyncedMetaData(key: string): void;
    /** Refuses at once with a warning: this is the server's entity, destroyed on the server; a client script destroys only its own local objects (LocalVehicle and the like have their own destroy). Nothing in the game is changed. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** A local assignment changes the script value until the server changes dimension or the entity leaves. Rendering and streaming still use the server dimension. Numbers are truncated, other values become zero. */
    get dimension(): number;
    set dimension(value: number);
    /** Whether its GTA entity exists on this client: false while it has none here (not streamed in) and once the snapshots stop listing it; otherwise what the newest snapshot found (DOES_ENTITY_EXIST). */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Freezes (true) or releases its GTA entity on this client (FREEZE_ENTITY_POSITION); resolves false when it has no GTA entity here or GTA refused. The frozen property does not change. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Whether the server has it frozen, by the newest snapshot; false when the server sent none. Assigning freezes or frees this client's GTA copy (FREEZE_ENTITY_POSITION); the value assigned reads back until the server changes its own flag or the entity leaves. */
    get frozen(): boolean;
    set frozen(value: boolean);
    /** The value setMeta stored under the key on this client, the same value that was stored; undefined for none. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of this client's own data on it (setMeta). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Resolves at once with speed: GET_ENTITY_SPEED in m/s by the newest snapshot, 0 while it is not streamed in. */
    getSpeedAsync(): Promise<number | null>;
    /** The same as getStreamSyncedMetaData: the server's stream-synced value under the key, decoded; undefined for none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** Returns the decoded value or `undefined` if absent. Server references resolve to local objects. Local overrides read back as set. Values clear on stream-out. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** The keys of the stream-synced data this client has for it. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The same as getStreamSyncedMetaDataKeys. */
    getStreamSyncedMetaKeys(): string[];
    /** The same as getSyncedMetaData: the server's synced value under the key, decoded; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** The value the server set as synced data on it (setSyncedMeta), decoded, with a server object in it resolved to this client's object; undefined for none. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** The keys of the synced data (setSyncedMeta on the server) this client has for it. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** The same as getSyncedMeta: the server's synced value under the key, decoded; undefined for none. */
    getVariable<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** Whether this client's own data on it (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** The same as hasStreamSyncedMetaData. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Whether this client has stream-synced data under the key for it. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMetaData. */
    hasSyncedMeta(key: string): boolean;
    /** Whether this client has synced data (setSyncedMeta on the server) under the key for it. */
    hasSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasVariable(key: string): boolean;
    /** Its heading in degrees: rot.z by the newest snapshot. */
    readonly heading: number;
    /** Its server id, by which its class's get finds it. */
    readonly id: number;
    /** Whether it is dead: IS_ENTITY_DEAD by the newest snapshot while it has a GTA entity here; false otherwise. */
    readonly isDead: boolean;
    /** Resolves at once with isDead. */
    isDeadAsync(): Promise<boolean | null>;
    /** Always true: the server made it. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client (scriptID is not 0), by the newest snapshot. */
    readonly isSpawned: boolean;
    /** Whether the server streams it to this client and the newest snapshot did not find its GTA entity gone; false once the snapshots stop listing it. It may still wait for its GTA entity (see isSpawned). */
    readonly isStreamedIn: boolean;
    /** Its LOD distance as the server set it, by the newest snapshot, 0 included; 100 when the snapshot has none. */
    readonly lodDistance: number;
    /** A new plain object of this client's own data on it (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomEntityMeta>;
    /** Its model hash as the server gave it. */
    readonly model: number;
    /** GET_ENTITY_MODEL of its GTA entity by the newest snapshot, unsigned; 0 while it is not streamed in. */
    readonly nativeModel: number;
    /** The player whose client simulates it (its network owner), by the newest snapshot; null for none. */
    readonly netOwner: PlayerLocal | Player | null;
    /** Its position by the newest snapshot: read from GTA while it is streamed in, else the last synced one. */
    readonly pos: Vector3;
    /** The same as id. */
    readonly remoteId: number;
    /** The same as id. */
    readonly remoteID: number;
    /** Resets the alpha of its GTA entity on this client (RESET_ENTITY_ALPHA); resolves false when it has no GTA entity here or GTA refused. */
    resetAlpha(): Promise<boolean>;
    /** Its rotation in radians (z is the heading) by the newest snapshot: read from GTA while it is streamed in, else the last synced one. */
    readonly rot: Vector3;
    /** The size this game draws it at, 1 for GTA's own. The server's scale sets it, and sets it again when its GTA object becomes another one. Assigning sizes it in this game only, until the server's next size or until it leaves this game: 0.1 to 10, else a RangeError; while it has no GTA object here nothing is sized and a warning is logged. It is sized around its origin, the zero point of its model. Only the drawing changes: natives and scripts read its position and matrix as at size 1. */
    scale: number;
    /** Its GTA handle on this client by the newest snapshot; 0 while it has no GTA entity here and once the snapshots stop listing it. */
    readonly scriptID: number;
    /** Sets the alpha of its GTA entity on this client (SET_ENTITY_ALPHA): alpha is clamped to 0–255 and made whole (a non-number counts as 0) and skin is passed on as the native's skin flag. Resolves false when it has no GTA entity here or GTA refused. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Turns collision of its GTA entity on or off on this client (SET_ENTITY_COLLISION); keepPhysics defaults to true. Resolves false when it has no GTA entity here or GTA refused. The collision property does not change. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores the value under the key on this client and fires metaChange; an object given alone sets each of its entries. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Moves its GTA entity on this client (SET_ENTITY_COORDS, clearing the area) and resolves true once that ran; false when it has no GTA entity here or GTA refused. The server is not told. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Turns its GTA entity on this client (radians; SET_ENTITY_ROTATION gets degrees, rotation order 2) and resolves true once that ran; false when it has no GTA entity here or GTA refused. The server is not told. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Changes this client’s copy without sending an event. A server update to the same key replaces the local value. Streaming the entity out clears it. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomEntityStreamSyncedMeta, K>): void;
    /** Shows or hides its GTA entity on this client with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false when it has no GTA entity here or GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Its speed in m/s: GET_ENTITY_SPEED by the newest snapshot; 0 while it is not streamed in. */
    readonly speed: number;
    /** Whether the server streams it to this client, by the newest snapshot; false once the snapshots stop listing it. */
    readonly streamed: boolean;
    /** A new plain object of the stream-synced data this client has for it on each read. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomEntityStreamSyncedMeta>;
    /** Its texture variation as the server set it, by the newest snapshot; 0 by default. */
    readonly textureVariation: number;
    /** Always 3 (BaseObjectType.Object). */
    readonly type: number;
    /** Whether this client still has it: the newest snapshot lists it (the same entity, not another under its id) and did not find its GTA entity gone; a kept object turns false once the snapshots stop listing it. */
    readonly valid: boolean;
    /** Whether it is visible: IS_ENTITY_VISIBLE by the newest snapshot while it is streamed in, else the server's setting (true when none was sent). */
    readonly visible: boolean;
}

export class Ped {
    private constructor();
    /** instanceof Ped holds for every Ped and every NativePed. */
    static [Symbol.hasInstance](value: unknown): value is Ped | NativePed;
    /** The peds of the old path this client knows, streamed in or not, then the native NPCs its GTA has now; LocalPeds are not included. */
    static readonly all: Array<Ped | NativePed>;
    /** The number of Ped.all. */
    static readonly count: number;
    /** A ped of the old path by its server id, else a native NPC by the id server scripts know it by; null when this client has neither. */
    static get(id: number): Ped | NativePed | null;
    /** The same as Ped.get. */
    static getByID(id: number): Ped | NativePed | null;
    /** The same as Ped.get: on the client the remote id is the server id. */
    static getByRemoteID(id: number): Ped | NativePed | null;
    /** The ped with this GTA handle: an old-path one streamed in, a LocalPed this client made or a native NPC; null for any other handle, a player's included. */
    static getByScriptID(scriptID: number): Ped | NativePed | LocalPed | null;
    /** Those of Ped.all whose isStreamedIn is true: the server streams them to this client (a native NPC: its GTA has it). */
    static readonly streamedIn: Array<Ped | NativePed>;
    /** Alpha 0–255 of its GTA entity (GET_ENTITY_ALPHA) by the newest snapshot; 255 while it is not streamed in. */
    readonly alpha: number;
    /** Its armour from its last sync, by the newest snapshot. A native NPC reads it off its copy in this game (GTA syncs it from the NPC’s owner), 0 while this game has none. */
    readonly armour: number;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Visual front-to-back multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyDepth: number;
    /** Body shape on supported freemode models, 0.85–1.15. Defaults to 1. Independent of width and depth. Only affects this client. Wait for the ped to spawn. */
    bodyShape: number;
    /** Visual width multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyWidth: number;
    /** Whether the server has its collision on, by the newest snapshot; true when the server sent none. */
    readonly collision: boolean;
    /** Hash of the weapon in its hands from its last sync, unsigned, by the newest snapshot; 0 when unknown. A native NPC reads it off its copy in this game (GTA syncs it from the NPC’s owner), 0 while this game has none. */
    readonly currentWeapon: number;
    /** Removes the key from this client's own data on it (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Drops the key from this client's copy of its stream-synced data (setStreamSyncedMeta on the server), without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteStreamSyncedMetaData(key: string): void;
    /** Drops the key from this client's copy of its synced data (setSyncedMeta on the server), without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteSyncedMetaData(key: string): void;
    /** Refuses at once with a warning: this is the server's entity, destroyed on the server; a client script destroys only its own local objects (LocalVehicle and the like have their own destroy). Nothing in the game is changed. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** A local assignment changes the script value until the server changes dimension or the entity leaves. Rendering and streaming still use the server dimension. Numbers are truncated, other values become zero. */
    get dimension(): number;
    set dimension(value: number);
    /** Whether its GTA entity exists on this client: false while it has none here (not streamed in) and once the snapshots stop listing it; otherwise what the newest snapshot found (DOES_ENTITY_EXIST). */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Freezes (true) or releases its GTA entity on this client (FREEZE_ENTITY_POSITION); resolves false when it has no GTA entity here or GTA refused. The frozen property does not change. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Whether the server has it frozen, by the newest snapshot; false when the server sent none. Assigning freezes or frees this client's GTA copy (FREEZE_ENTITY_POSITION); the value assigned reads back until the server changes its own flag or the entity leaves. */
    get frozen(): boolean;
    set frozen(value: boolean);
    /** The value setMeta stored under the key on this client, the same value that was stored; undefined for none. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomPedMeta, K>;
    /** The keys of this client's own data on it (setMeta). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Resolves at once with speed: GET_ENTITY_SPEED in m/s by the newest snapshot, 0 while it is not streamed in. */
    getSpeedAsync(): Promise<number | null>;
    /** The same as getStreamSyncedMetaData: the server's stream-synced value under the key, decoded; undefined for none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** Returns the decoded value or `undefined` if absent. Server references resolve to local objects. Local overrides read back as set. Values clear on stream-out. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** The keys of the stream-synced data this client has for it. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The same as getStreamSyncedMetaDataKeys. */
    getStreamSyncedMetaKeys(): string[];
    /** The same as getSyncedMetaData: the server's synced value under the key, decoded; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** The value the server set as synced data on it (setSyncedMeta), decoded, with a server object in it resolved to this client's object; undefined for none. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** The keys of the synced data (setSyncedMeta on the server) this client has for it. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** The same as getSyncedMeta: the server's synced value under the key, decoded; undefined for none. */
    getVariable<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** Whether this client's own data on it (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** The same as hasStreamSyncedMetaData. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Whether this client has stream-synced data under the key for it. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMetaData. */
    hasSyncedMeta(key: string): boolean;
    /** Whether this client has synced data (setSyncedMeta on the server) under the key for it. */
    hasSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasVariable(key: string): boolean;
    /** Its heading in degrees: rot.z by the newest snapshot. */
    readonly heading: number;
    /** Its health from its last sync, by the newest snapshot. A native NPC reads it off its copy in this game (GTA syncs it from the NPC’s owner), 0 while this game has none. */
    readonly health: number;
    /** Its server id, by which its class's get finds it. */
    readonly id: number;
    /** Whether it is dead: IS_ENTITY_DEAD by the newest snapshot while it has a GTA entity here; false otherwise. */
    readonly isDead: boolean;
    /** Resolves at once with isDead. */
    isDeadAsync(): Promise<boolean | null>;
    /** Always false: a ped of the old path (a NativePed reads true). */
    readonly isNative: false;
    /** Always true: the server made it. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client (scriptID is not 0), by the newest snapshot. */
    readonly isSpawned: boolean;
    /** Whether the server streams it to this client and the newest snapshot did not find its GTA entity gone; false once the snapshots stop listing it. It may still wait for its GTA entity (see isSpawned). */
    readonly isStreamedIn: boolean;
    /** Its maximum health from its last sync, by the newest snapshot; 200 when none was sent. A native NPC reads it off its copy in this game (GTA syncs it from the NPC’s owner), 0 while this game has none. */
    readonly maxHealth: number;
    /** A new plain object of this client's own data on it (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomPedMeta>;
    /** Its model hash as the server gave it. */
    readonly model: number;
    /** GET_ENTITY_MODEL of its GTA entity by the newest snapshot, unsigned; 0 while it is not streamed in. */
    readonly nativeModel: number;
    /** The player whose client simulates it (its network owner), by the newest snapshot; null for none. */
    readonly netOwner: PlayerLocal | Player | null;
    /** Its position by the newest snapshot: read from GTA while it is streamed in, else the last synced one. */
    readonly pos: Vector3;
    /** The same as id. */
    readonly remoteId: number;
    /** The same as id. */
    readonly remoteID: number;
    /** Resets the alpha of its GTA entity on this client (RESET_ENTITY_ALPHA); resolves false when it has no GTA entity here or GTA refused. */
    resetAlpha(): Promise<boolean>;
    /** Its rotation in radians (z is the heading) by the newest snapshot: read from GTA while it is streamed in, else the last synced one. */
    readonly rot: Vector3;
    /** Visual height multiplier, 0.1–10. Defaults to 1. Keeps bodyWidth, bodyDepth and bodyShape unchanged. Values outside this range throw RangeError. A local assignment lasts until the next server size change or a new ped. */
    scale: number;
    /** Its GTA handle on this client by the newest snapshot; 0 while it has no GTA entity here and once the snapshots stop listing it. */
    readonly scriptID: number;
    /** Sets the alpha of its GTA entity on this client (SET_ENTITY_ALPHA): alpha is clamped to 0–255 and made whole (a non-number counts as 0) and skin is passed on as the native's skin flag. Resolves false when it has no GTA entity here or GTA refused. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Sets height (0.1–10), width, depth and optional shape (0.85–1.15) together. Omitting shape resets it to 1. parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. An out-of-range value throws RangeError before any change. Collision stays unchanged. Only affects this client. Wait for the ped to spawn. */
    setBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** Turns collision of its GTA entity on or off on this client (SET_ENTITY_COLLISION); keepPhysics defaults to true. Resolves false when it has no GTA entity here or GTA refused. The collision property does not change. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores the value under the key on this client and fires metaChange; an object given alone sets each of its entries. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPedMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomPedMeta>): void;
    /** Moves its GTA entity on this client (SET_ENTITY_COORDS, clearing the area) and resolves true once that ran; false when it has no GTA entity here or GTA refused. The server is not told. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Turns its GTA entity on this client (radians; SET_ENTITY_ROTATION gets degrees, rotation order 2) and resolves true once that ran; false when it has no GTA entity here or GTA refused. The server is not told. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Changes this client’s copy without sending an event. A server update to the same key replaces the local value. Streaming the entity out clears it. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPedStreamSyncedMeta, K>): void;
    /** Shows or hides its GTA entity on this client with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false when it has no GTA entity here or GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Its speed in m/s: GET_ENTITY_SPEED by the newest snapshot; 0 while it is not streamed in. */
    readonly speed: number;
    /** Whether the server streams it to this client, by the newest snapshot; false once the snapshots stop listing it. */
    readonly streamed: boolean;
    /** A new plain object of the stream-synced data this client has for it on each read. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomPedStreamSyncedMeta>;
    /** Always 2 (BaseObjectType.Ped). */
    readonly type: number;
    /** Whether this client still has it: the newest snapshot lists it (the same entity, not another under its id) and did not find its GTA entity gone; a kept object turns false once the snapshots stop listing it. */
    readonly valid: boolean;
    /** Whether it is visible: IS_ENTITY_VISIBLE by the newest snapshot while it is streamed in, else the server's setting (true when none was sent). */
    readonly visible: boolean;
}

export const PedConfigFlag: {
    readonly "100": "IsDrunk";
    readonly "101": "ForcedAim";
    readonly "104": "IsNotRagdollAndNotPlayingAnim";
    readonly "105": "ForceReload";
    readonly "106": "DontActivateRagdollFromVehicleImpact";
    readonly "107": "DontActivateRagdollFromBulletImpact";
    readonly "108": "DontActivateRagdollFromExplosions";
    readonly "109": "DontActivateRagdollFromFire";
    readonly "110": "DontActivateRagdollFromElectrocution";
    readonly "113": "KeepWeaponHolsteredUnlessFired";
    readonly "116": "GetOutBurningVehicle";
    readonly "117": "BumpedByPlayer";
    readonly "118": "RunFromFiresAndExplosions";
    readonly "119": "TreatAsPlayerDuringTargeting";
    readonly "120": "IsHandCuffed";
    readonly "121": "IsAnkleCuffed";
    readonly "122": "DisableMelee";
    readonly "123": "DisableUnarmedDrivebys";
    readonly "124": "JustGetsPulledOutWhenElectrocuted";
    readonly "125": "NmMessage466";
    readonly "126": "WillNotHotwireLawEnforcementVehicle";
    readonly "127": "WillCommandeerRatherThanJack";
    readonly "128": "CanBeAgitated";
    readonly "129": "ForcePedToFaceLeftInCover";
    readonly "13": "NeverLeavesGroup";
    readonly "130": "ForcePedToFaceRightInCover";
    readonly "131": "BlockPedFromTurningInCover";
    readonly "132": "KeepRelationshipGroupAfterCleanUp";
    readonly "133": "ForcePedToBeDragged";
    readonly "134": "PreventPedFromReactingToBeingJacked";
    readonly "135": "IsScuba";
    readonly "136": "WillArrestRatherThanJack";
    readonly "137": "RemoveDeadExtraFarAway";
    readonly "138": "RidingTrain";
    readonly "139": "ArrestResult";
    readonly "140": "CanAttackFriendly";
    readonly "141": "WillJackAnyPlayer";
    readonly "144": "WillJackWantedPlayersRatherThanStealCar";
    readonly "145": "ShootingAnimFlag";
    readonly "146": "DisableLadderClimbing";
    readonly "147": "StairsDetected";
    readonly "148": "SlopeDetected";
    readonly "150": "CowerInsteadOfFlee";
    readonly "151": "CanActivateRagdollWhenVehicleUpsideDown";
    readonly "152": "AlwaysRespondToCriesForHelp";
    readonly "153": "DisableBloodPoolCreation";
    readonly "154": "ShouldFixIfNoCollision";
    readonly "155": "CanPerformArrest";
    readonly "156": "CanPerformUncuff";
    readonly "157": "CanBeArrested";
    readonly "159": "PlayerPreferFrontSeatMP";
    readonly "166": "IsInjured";
    readonly "167": "DontEnterVehiclesInPlayersGroup";
    readonly "169": "PreventAllMeleeTaunts";
    readonly "17": "BlockNonTemporaryEvents";
    readonly "170": "IsInjured2";
    readonly "171": "AlwaysSeeApproachingVehicles";
    readonly "172": "CanDiveAwayFromApproachingVehicles";
    readonly "173": "AllowPlayerToInterruptVehicleEntryExit";
    readonly "174": "OnlyAttackLawIfPlayerIsWanted";
    readonly "177": "PedsJackingMeDontGetIn";
    readonly "179": "PedIgnoresAnimInterruptEvents";
    readonly "18": "CanPunch";
    readonly "180": "IsInCustody";
    readonly "181": "ForceStandardBumpReactionThresholds";
    readonly "182": "LawWillOnlyAttackIfPlayerIsWanted";
    readonly "183": "IsAgitated";
    readonly "184": "PreventAutoShuffleToDriversSeat";
    readonly "185": "UseKinematicModeWhenStationary";
    readonly "186": "EnableWeaponBlocking";
    readonly "187": "HasHurtStarted";
    readonly "188": "DisableHurt";
    readonly "189": "PlayerIsWeird";
    readonly "193": "DoNothingWhenOnFootByDefault";
    readonly "194": "UsingScenario";
    readonly "195": "VisibleOnScreen";
    readonly "199": "DontActivateRagdollOnVehicleCollisionWhenDead";
    readonly "2": "NoCriticalHits";
    readonly "200": "HasBeenInArmedCombat";
    readonly "202": "AvoidanceIgnoreAll";
    readonly "203": "AvoidanceIgnoredByAll";
    readonly "204": "AvoidanceIgnoreGroup1";
    readonly "205": "AvoidanceMemberOfGroup1";
    readonly "206": "ForcedToUseSpecificGroupSeatIndex";
    readonly "208": "DisableExplosionReactions";
    readonly "209": "DodgedPlayer";
    readonly "210": "WaitingForPlayerControlInterrupt";
    readonly "211": "ForcedToStayInCover";
    readonly "212": "GeneratesSoundEvents";
    readonly "213": "ListensToSoundEvents";
    readonly "214": "AllowToBeTargetedInAVehicle";
    readonly "215": "WaitForDirectEntryPointToBeFreeWhenExiting";
    readonly "216": "OnlyRequireOnePressToExitVehicle";
    readonly "217": "ForceExitToSkyDive";
    readonly "220": "DontEnterLeadersVehicle";
    readonly "221": "DisableExitToSkyDive";
    readonly "223": "Shrink";
    readonly "224": "MeleeCombat";
    readonly "225": "DisablePotentialToBeWalkedIntoResponse";
    readonly "226": "DisablePedAvoidance";
    readonly "227": "ForceRagdollUponDeath";
    readonly "229": "DisablePanicInVehicle";
    readonly "230": "AllowedToDetachTrailer";
    readonly "236": "IsHoldingProp";
    readonly "237": "BlocksPathingWhenDead";
    readonly "24": "IgnoreSeenMelee";
    readonly "240": "ForceSkinCharacterCloth";
    readonly "241": "DisableStoppingVehicleEngine";
    readonly "242": "PhoneDisableTextingAnimations";
    readonly "243": "PhoneDisableTalkingAnimations";
    readonly "244": "PhoneDisableCameraAnimations";
    readonly "245": "DisableBlindFiringInShotReactions";
    readonly "246": "AllowNearbyCoverUsage";
    readonly "248": "CanPlayInCarIdles";
    readonly "249": "CanAttackNonWantedPlayerAsLaw";
    readonly "250": "WillTakeDamageWhenVehicleCrashes";
    readonly "251": "AICanDrivePlayerAsRearPassenger";
    readonly "252": "PlayerCanJackFriendlyPlayers";
    readonly "253": "IsOnStairs";
    readonly "255": "AIDriverAllowFriendlyPassengerSeatEntry";
    readonly "257": "AllowMissionPedToUseInjuredMovement";
    readonly "261": "PreventUsingLowerPrioritySeats";
    readonly "264": "DisableClosingVehicleDoor";
    readonly "268": "TeleportToLeaderVehicle";
    readonly "269": "AvoidanceIgnoreWeirdPedBuffer";
    readonly "270": "OnStairSlope";
    readonly "272": "DontBlipCop";
    readonly "273": "ClimbedShiftedFence";
    readonly "275": "KillWhenTrapped";
    readonly "276": "EdgeDetected";
    readonly "279": "AvoidTearGas";
    readonly "281": "NoWrithe";
    readonly "282": "OnlyUseForcedSeatWhenEnteringHeliInGroup";
    readonly "285": "DisableWeirdPedEvents";
    readonly "286": "ShouldChargeNow";
    readonly "287": "RagdollingOnBoat";
    readonly "288": "HasBrandishedWeapon";
    readonly "29": "GetOutUndriveableVehicle";
    readonly "292": "FreezePosition";
    readonly "294": "DisableShockingEvents";
    readonly "296": "NeverReactToPedOnRoof";
    readonly "299": "DisableShockingDrivingOnPavementEvents";
    readonly "3": "DrownsInWater";
    readonly "301": "DisablePedConstraints";
    readonly "302": "ForceInitialPeekInCover";
    readonly "305": "DisableJumpingFromVehiclesAfterLeader";
    readonly "310": "IsInCluster";
    readonly "311": "ShoutToGroupOnPlayerMelee";
    readonly "312": "IgnoredByAutoOpenDoors";
    readonly "314": "NoPedMelee";
    readonly "315": "CheckLoSForSoundEvents";
    readonly "317": "CanSayFollowedByPlayerAudio";
    readonly "318": "ActivateRagdollFromMinorPlayerContact";
    readonly "32": "CanFlyThruWindscreen";
    readonly "320": "ForcePoseCharacterCloth";
    readonly "321": "HasClothCollisionBounds";
    readonly "322": "HasHighHeels";
    readonly "324": "DontBehaveLikeLaw";
    readonly "326": "DisablePoliceInvestigatingBody";
    readonly "327": "DisableWritheShootFromGround";
    readonly "328": "LowerPriorityOfWarpSeats";
    readonly "329": "DisableTalkTo";
    readonly "33": "DiesWhenRagdoll";
    readonly "330": "DontBlip";
    readonly "331": "IsSwitchingWeapon";
    readonly "332": "IgnoreLegIkRestrictions";
    readonly "339": "AllowTaskDoNothingTimeslicing";
    readonly "34": "HasHelmet";
    readonly "342": "NotAllowedToJackAnyPlayers";
    readonly "345": "AlwaysLeaveTrainUponArrival";
    readonly "347": "OnlyWritheFromWeaponDamage";
    readonly "348": "UseSloMoBloodVfx";
    readonly "349": "EquipJetpack";
    readonly "35": "PutOnMotorcycleHelmet";
    readonly "350": "PreventDraggedOutOfCarThreatResponse";
    readonly "356": "ForceDeepSurfaceCheck";
    readonly "357": "DisableDeepSurfaceAnims";
    readonly "358": "DontBlipNotSynced";
    readonly "359": "IsDuckingInVehicle";
    readonly "36": "DontTakeOffHelmet";
    readonly "360": "PreventAutoShuffleToTurretSeat";
    readonly "361": "DisableEventInteriorStatusCheck";
    readonly "362": "HasReserveParachute";
    readonly "363": "UseReserveParachute";
    readonly "364": "TreatDislikeAsHateWhenInCombat";
    readonly "365": "OnlyUpdateTargetWantedIfSeen";
    readonly "366": "AllowAutoShuffleToDriversSeat";
    readonly "372": "PreventReactingToSilencedCloneBullets";
    readonly "373": "DisableInjuredCryForHelpEvents";
    readonly "374": "NeverLeaveTrain";
    readonly "375": "DontDropJetpackOnDeath";
    readonly "380": "DisableAutoEquipHelmetsInBikes";
    readonly "388": "IsClimbingLadder";
    readonly "389": "HasBareFeet";
    readonly "39": "DisableEvasiveDives";
    readonly "391": "GoOnWithoutVehicleIfItIsUnableToGetBackToRoad";
    readonly "392": "BlockDroppingHealthSnacksOnDeath";
    readonly "394": "ForceThreatResponseToNonFriendToFriendMeleeActions";
    readonly "395": "DontRespondToRandomPedsDamage";
    readonly "396": "AllowContinuousThreatResponseWantedLevelUpdates";
    readonly "397": "KeepTargetLossResponseOnCleanup";
    readonly "398": "PlayersDontDragMeOutOfCar";
    readonly "399": "BroadcastRepondedToThreatWhenGoingToPointShooting";
    readonly "4": "DisableReticuleFixedLockon";
    readonly "400": "IgnorePedTypeForIsFriendlyWith";
    readonly "401": "TreatNonFriendlyAsHateWhenInCombat";
    readonly "402": "DontLeaveVehicleIfLeaderNotInVehicle";
    readonly "404": "AllowMeleeReactionIfMeleeProofIsOn";
    readonly "407": "UseNormalExplosionDamageWhenBlownUpInVehicle";
    readonly "408": "DisableHomingMissileLockForVehiclePedInside";
    readonly "409": "DisableTakeOffScubaGear";
    readonly "410": "Alpha";
    readonly "411": "LawPedsCanFleeFromNonWantedPlayer";
    readonly "412": "ForceBlipSecurityPedsIfPlayerIsWanted";
    readonly "413": "IsHolsteringWeapon";
    readonly "414": "UseGoToPointForScenarioNavigation";
    readonly "415": "DontClearLocalPassengersWantedLevel";
    readonly "416": "BlockAutoSwapOnWeaponPickups";
    readonly "417": "ThisPedIsATargetPriorityForAI";
    readonly "418": "IsSwitchingHelmetVisor";
    readonly "419": "ForceHelmetVisorSwitch";
    readonly "42": "DontInfluenceWantedLevel";
    readonly "421": "FlamingFootprints";
    readonly "422": "DisableVehicleCombat";
    readonly "423": "DisablePropKnockOff";
    readonly "424": "FallsLikeAircraft";
    readonly "426": "UseLockpickVehicleEntryAnimations";
    readonly "427": "IgnoreInteriorCheckForSprinting";
    readonly "428": "SwatHeliSpawnWithinLastSpottedLocation";
    readonly "429": "DisableStartingVehicleEngine";
    readonly "43": "DisablePlayerLockon";
    readonly "430": "IgnoreBeingOnFire";
    readonly "431": "DisableTurretOrRearSeatPreference";
    readonly "432": "DisableWantedHelicopterSpawning";
    readonly "433": "UseTargetPerceptionForCreatingAimedAtEvents";
    readonly "434": "DisableHomingMissileLockon";
    readonly "435": "ForceIgnoreMaxMeleeActiveSupportCombatants";
    readonly "436": "StayInDefensiveAreaWhenInVehicle";
    readonly "437": "DontShoutTargetPosition";
    readonly "438": "DisableHelmetArmor";
    readonly "44": "DisableLockonToRandomPeds";
    readonly "441": "PreventVehExitDueToInvalidWeapon";
    readonly "442": "IgnoreNetSessionFriendlyFireCheckForAllowDamage";
    readonly "443": "DontLeaveCombatIfTargetPlayerIsAttackedByPolice";
    readonly "444": "CheckLockedBeforeWarp";
    readonly "445": "DontShuffleInVehicleToMakeRoom";
    readonly "446": "GiveWeaponOnGetup";
    readonly "447": "DontHitVehicleWithProjectiles";
    readonly "448": "DisableForcedEntryForOpenVehiclesFromTryLockedDoor";
    readonly "449": "FiresDummyRockets";
    readonly "45": "AllowLockonToFriendlyPlayers";
    readonly "450": "IsArresting";
    readonly "451": "IsDecoyPed";
    readonly "452": "HasEstablishedDecoy";
    readonly "453": "BlockDispatchedHelicoptersFromLanding";
    readonly "454": "DontCryForHelpOnStun";
    readonly "456": "CanBeIncapacitated";
    readonly "457": "MutableForcedAim";
    readonly "458": "DontChangeTargetFromMelee";
    readonly "47": "BeingDeleted";
    readonly "48": "BlockWeaponSwitching";
    readonly "52": "NoCollision";
    readonly "58": "IsShooting";
    readonly "59": "WasShooting";
    readonly "60": "IsOnGround";
    readonly "61": "WasOnGround";
    readonly "62": "InVehicle";
    readonly "63": "OnMount";
    readonly "64": "AttachedToVehicle";
    readonly "65": "IsSwimming";
    readonly "66": "WasSwimming";
    readonly "67": "IsSkiing";
    readonly "68": "IsSitting";
    readonly "69": "KilledByStealth";
    readonly "7": "UpperBodyDamageAnimsOnly";
    readonly "70": "KilledByTakedown";
    readonly "71": "Knockedout";
    readonly "72": "IsSniperScopeActive";
    readonly "73": "SuperDead";
    readonly "75": "UsingCoverPoint";
    readonly "76": "IsInTheAir";
    readonly "78": "IsAimingGun";
    readonly "93": "ForcePedLoadCover";
    readonly "97": "VaultFromCover";
    readonly ActivateRagdollFromMinorPlayerContact: 318;
    readonly AICanDrivePlayerAsRearPassenger: 251;
    readonly AIDriverAllowFriendlyPassengerSeatEntry: 255;
    readonly AllowAutoShuffleToDriversSeat: 366;
    readonly AllowContinuousThreatResponseWantedLevelUpdates: 396;
    readonly AllowedToDetachTrailer: 230;
    readonly AllowLockonToFriendlyPlayers: 45;
    readonly AllowMeleeReactionIfMeleeProofIsOn: 404;
    readonly AllowMissionPedToUseInjuredMovement: 257;
    readonly AllowNearbyCoverUsage: 246;
    readonly AllowPlayerToInterruptVehicleEntryExit: 173;
    readonly AllowTaskDoNothingTimeslicing: 339;
    readonly AllowToBeTargetedInAVehicle: 214;
    readonly Alpha: 410;
    readonly AlwaysLeaveTrainUponArrival: 345;
    readonly AlwaysRespondToCriesForHelp: 152;
    readonly AlwaysSeeApproachingVehicles: 171;
    readonly ArrestResult: 139;
    readonly AttachedToVehicle: 64;
    readonly AvoidanceIgnoreAll: 202;
    readonly AvoidanceIgnoredByAll: 203;
    readonly AvoidanceIgnoreGroup1: 204;
    readonly AvoidanceIgnoreWeirdPedBuffer: 269;
    readonly AvoidanceMemberOfGroup1: 205;
    readonly AvoidTearGas: 279;
    readonly BeingDeleted: 47;
    readonly BlockAutoSwapOnWeaponPickups: 416;
    readonly BlockDispatchedHelicoptersFromLanding: 453;
    readonly BlockDroppingHealthSnacksOnDeath: 392;
    readonly BlockNonTemporaryEvents: 17;
    readonly BlockPedFromTurningInCover: 131;
    readonly BlocksPathingWhenDead: 237;
    readonly BlockWeaponSwitching: 48;
    readonly BroadcastRepondedToThreatWhenGoingToPointShooting: 399;
    readonly BumpedByPlayer: 117;
    readonly CanActivateRagdollWhenVehicleUpsideDown: 151;
    readonly CanAttackFriendly: 140;
    readonly CanAttackNonWantedPlayerAsLaw: 249;
    readonly CanBeAgitated: 128;
    readonly CanBeArrested: 157;
    readonly CanBeIncapacitated: 456;
    readonly CanDiveAwayFromApproachingVehicles: 172;
    readonly CanFlyThruWindscreen: 32;
    readonly CanPerformArrest: 155;
    readonly CanPerformUncuff: 156;
    readonly CanPlayInCarIdles: 248;
    readonly CanPunch: 18;
    readonly CanSayFollowedByPlayerAudio: 317;
    readonly CheckLockedBeforeWarp: 444;
    readonly CheckLoSForSoundEvents: 315;
    readonly ClimbedShiftedFence: 273;
    readonly CowerInsteadOfFlee: 150;
    readonly DiesWhenRagdoll: 33;
    readonly DisableAutoEquipHelmetsInBikes: 380;
    readonly DisableBlindFiringInShotReactions: 245;
    readonly DisableBloodPoolCreation: 153;
    readonly DisableClosingVehicleDoor: 264;
    readonly DisableDeepSurfaceAnims: 357;
    readonly DisableEvasiveDives: 39;
    readonly DisableEventInteriorStatusCheck: 361;
    readonly DisableExitToSkyDive: 221;
    readonly DisableExplosionReactions: 208;
    readonly DisableForcedEntryForOpenVehiclesFromTryLockedDoor: 448;
    readonly DisableHelmetArmor: 438;
    readonly DisableHomingMissileLockForVehiclePedInside: 408;
    readonly DisableHomingMissileLockon: 434;
    readonly DisableHurt: 188;
    readonly DisableInjuredCryForHelpEvents: 373;
    readonly DisableJumpingFromVehiclesAfterLeader: 305;
    readonly DisableLadderClimbing: 146;
    readonly DisableLockonToRandomPeds: 44;
    readonly DisableMelee: 122;
    readonly DisablePanicInVehicle: 229;
    readonly DisablePedAvoidance: 226;
    readonly DisablePedConstraints: 301;
    readonly DisablePlayerLockon: 43;
    readonly DisablePoliceInvestigatingBody: 326;
    readonly DisablePotentialToBeWalkedIntoResponse: 225;
    readonly DisablePropKnockOff: 423;
    readonly DisableReticuleFixedLockon: 4;
    readonly DisableShockingDrivingOnPavementEvents: 299;
    readonly DisableShockingEvents: 294;
    readonly DisableStartingVehicleEngine: 429;
    readonly DisableStoppingVehicleEngine: 241;
    readonly DisableTakeOffScubaGear: 409;
    readonly DisableTalkTo: 329;
    readonly DisableTurretOrRearSeatPreference: 431;
    readonly DisableUnarmedDrivebys: 123;
    readonly DisableVehicleCombat: 422;
    readonly DisableWantedHelicopterSpawning: 432;
    readonly DisableWeirdPedEvents: 285;
    readonly DisableWritheShootFromGround: 327;
    readonly DodgedPlayer: 209;
    readonly DoNothingWhenOnFootByDefault: 193;
    readonly DontActivateRagdollFromBulletImpact: 107;
    readonly DontActivateRagdollFromElectrocution: 110;
    readonly DontActivateRagdollFromExplosions: 108;
    readonly DontActivateRagdollFromFire: 109;
    readonly DontActivateRagdollFromVehicleImpact: 106;
    readonly DontActivateRagdollOnVehicleCollisionWhenDead: 199;
    readonly DontBehaveLikeLaw: 324;
    readonly DontBlip: 330;
    readonly DontBlipCop: 272;
    readonly DontBlipNotSynced: 358;
    readonly DontChangeTargetFromMelee: 458;
    readonly DontClearLocalPassengersWantedLevel: 415;
    readonly DontCryForHelpOnStun: 454;
    readonly DontDropJetpackOnDeath: 375;
    readonly DontEnterLeadersVehicle: 220;
    readonly DontEnterVehiclesInPlayersGroup: 167;
    readonly DontHitVehicleWithProjectiles: 447;
    readonly DontInfluenceWantedLevel: 42;
    readonly DontLeaveCombatIfTargetPlayerIsAttackedByPolice: 443;
    readonly DontLeaveVehicleIfLeaderNotInVehicle: 402;
    readonly DontRespondToRandomPedsDamage: 395;
    readonly DontShoutTargetPosition: 437;
    readonly DontShuffleInVehicleToMakeRoom: 445;
    readonly DontTakeOffHelmet: 36;
    readonly DrownsInWater: 3;
    readonly EdgeDetected: 276;
    readonly EnableWeaponBlocking: 186;
    readonly EquipJetpack: 349;
    readonly FallsLikeAircraft: 424;
    readonly FiresDummyRockets: 449;
    readonly FlamingFootprints: 421;
    readonly ForceBlipSecurityPedsIfPlayerIsWanted: 412;
    readonly ForcedAim: 101;
    readonly ForceDeepSurfaceCheck: 356;
    readonly ForcedToStayInCover: 211;
    readonly ForcedToUseSpecificGroupSeatIndex: 206;
    readonly ForceExitToSkyDive: 217;
    readonly ForceHelmetVisorSwitch: 419;
    readonly ForceIgnoreMaxMeleeActiveSupportCombatants: 435;
    readonly ForceInitialPeekInCover: 302;
    readonly ForcePedLoadCover: 93;
    readonly ForcePedToBeDragged: 133;
    readonly ForcePedToFaceLeftInCover: 129;
    readonly ForcePedToFaceRightInCover: 130;
    readonly ForcePoseCharacterCloth: 320;
    readonly ForceRagdollUponDeath: 227;
    readonly ForceReload: 105;
    readonly ForceSkinCharacterCloth: 240;
    readonly ForceStandardBumpReactionThresholds: 181;
    readonly ForceThreatResponseToNonFriendToFriendMeleeActions: 394;
    readonly FreezePosition: 292;
    readonly GeneratesSoundEvents: 212;
    readonly GetOutBurningVehicle: 116;
    readonly GetOutUndriveableVehicle: 29;
    readonly GiveWeaponOnGetup: 446;
    readonly GoOnWithoutVehicleIfItIsUnableToGetBackToRoad: 391;
    readonly HasBareFeet: 389;
    readonly HasBeenInArmedCombat: 200;
    readonly HasBrandishedWeapon: 288;
    readonly HasClothCollisionBounds: 321;
    readonly HasEstablishedDecoy: 452;
    readonly HasHelmet: 34;
    readonly HasHighHeels: 322;
    readonly HasHurtStarted: 187;
    readonly HasReserveParachute: 362;
    readonly IgnoreBeingOnFire: 430;
    readonly IgnoredByAutoOpenDoors: 312;
    readonly IgnoreInteriorCheckForSprinting: 427;
    readonly IgnoreLegIkRestrictions: 332;
    readonly IgnoreNetSessionFriendlyFireCheckForAllowDamage: 442;
    readonly IgnorePedTypeForIsFriendlyWith: 400;
    readonly IgnoreSeenMelee: 24;
    readonly InVehicle: 62;
    readonly IsAgitated: 183;
    readonly IsAimingGun: 78;
    readonly IsAnkleCuffed: 121;
    readonly IsArresting: 450;
    readonly IsClimbingLadder: 388;
    readonly IsDecoyPed: 451;
    readonly IsDrunk: 100;
    readonly IsDuckingInVehicle: 359;
    readonly IsHandCuffed: 120;
    readonly IsHoldingProp: 236;
    readonly IsHolsteringWeapon: 413;
    readonly IsInCluster: 310;
    readonly IsInCustody: 180;
    readonly IsInjured: 166;
    readonly IsInjured2: 170;
    readonly IsInTheAir: 76;
    readonly IsNotRagdollAndNotPlayingAnim: 104;
    readonly IsOnGround: 60;
    readonly IsOnStairs: 253;
    readonly IsScuba: 135;
    readonly IsShooting: 58;
    readonly IsSitting: 68;
    readonly IsSkiing: 67;
    readonly IsSniperScopeActive: 72;
    readonly IsSwimming: 65;
    readonly IsSwitchingHelmetVisor: 418;
    readonly IsSwitchingWeapon: 331;
    readonly JustGetsPulledOutWhenElectrocuted: 124;
    readonly KeepRelationshipGroupAfterCleanUp: 132;
    readonly KeepTargetLossResponseOnCleanup: 397;
    readonly KeepWeaponHolsteredUnlessFired: 113;
    readonly KilledByStealth: 69;
    readonly KilledByTakedown: 70;
    readonly KillWhenTrapped: 275;
    readonly Knockedout: 71;
    readonly LawPedsCanFleeFromNonWantedPlayer: 411;
    readonly LawWillOnlyAttackIfPlayerIsWanted: 182;
    readonly ListensToSoundEvents: 213;
    readonly LowerPriorityOfWarpSeats: 328;
    readonly MeleeCombat: 224;
    readonly MutableForcedAim: 457;
    readonly NeverLeavesGroup: 13;
    readonly NeverLeaveTrain: 374;
    readonly NeverReactToPedOnRoof: 296;
    readonly NmMessage466: 125;
    readonly NoCollision: 52;
    readonly NoCriticalHits: 2;
    readonly NoPedMelee: 314;
    readonly NotAllowedToJackAnyPlayers: 342;
    readonly NoWrithe: 281;
    readonly OnlyAttackLawIfPlayerIsWanted: 174;
    readonly OnlyRequireOnePressToExitVehicle: 216;
    readonly OnlyUpdateTargetWantedIfSeen: 365;
    readonly OnlyUseForcedSeatWhenEnteringHeliInGroup: 282;
    readonly OnlyWritheFromWeaponDamage: 347;
    readonly OnMount: 63;
    readonly OnStairSlope: 270;
    readonly PedIgnoresAnimInterruptEvents: 179;
    readonly PedsJackingMeDontGetIn: 177;
    readonly PhoneDisableCameraAnimations: 244;
    readonly PhoneDisableTalkingAnimations: 243;
    readonly PhoneDisableTextingAnimations: 242;
    readonly PlayerCanJackFriendlyPlayers: 252;
    readonly PlayerIsWeird: 189;
    readonly PlayerPreferFrontSeatMP: 159;
    readonly PlayersDontDragMeOutOfCar: 398;
    readonly PreventAllMeleeTaunts: 169;
    readonly PreventAutoShuffleToDriversSeat: 184;
    readonly PreventAutoShuffleToTurretSeat: 360;
    readonly PreventDraggedOutOfCarThreatResponse: 350;
    readonly PreventPedFromReactingToBeingJacked: 134;
    readonly PreventReactingToSilencedCloneBullets: 372;
    readonly PreventUsingLowerPrioritySeats: 261;
    readonly PreventVehExitDueToInvalidWeapon: 441;
    readonly PutOnMotorcycleHelmet: 35;
    readonly RagdollingOnBoat: 287;
    readonly RemoveDeadExtraFarAway: 137;
    readonly RidingTrain: 138;
    readonly RunFromFiresAndExplosions: 118;
    readonly ShootingAnimFlag: 145;
    readonly ShouldChargeNow: 286;
    readonly ShouldFixIfNoCollision: 154;
    readonly ShoutToGroupOnPlayerMelee: 311;
    readonly Shrink: 223;
    readonly SlopeDetected: 148;
    readonly StairsDetected: 147;
    readonly StayInDefensiveAreaWhenInVehicle: 436;
    readonly SuperDead: 73;
    readonly SwatHeliSpawnWithinLastSpottedLocation: 428;
    readonly TeleportToLeaderVehicle: 268;
    readonly ThisPedIsATargetPriorityForAI: 417;
    readonly TreatAsPlayerDuringTargeting: 119;
    readonly TreatDislikeAsHateWhenInCombat: 364;
    readonly TreatNonFriendlyAsHateWhenInCombat: 401;
    readonly UpperBodyDamageAnimsOnly: 7;
    readonly UseGoToPointForScenarioNavigation: 414;
    readonly UseKinematicModeWhenStationary: 185;
    readonly UseLockpickVehicleEntryAnimations: 426;
    readonly UseNormalExplosionDamageWhenBlownUpInVehicle: 407;
    readonly UseReserveParachute: 363;
    readonly UseSloMoBloodVfx: 348;
    readonly UseTargetPerceptionForCreatingAimedAtEvents: 433;
    readonly UsingCoverPoint: 75;
    readonly UsingScenario: 194;
    readonly VaultFromCover: 97;
    readonly VisibleOnScreen: 195;
    readonly WaitForDirectEntryPointToBeFreeWhenExiting: 215;
    readonly WaitingForPlayerControlInterrupt: 210;
    readonly WasOnGround: 61;
    readonly WasShooting: 59;
    readonly WasSwimming: 66;
    readonly WillArrestRatherThanJack: 136;
    readonly WillCommandeerRatherThanJack: 127;
    readonly WillJackAnyPlayer: 141;
    readonly WillJackWantedPlayersRatherThanStealCar: 144;
    readonly WillNotHotwireLawEnforcementVehicle: 126;
    readonly WillTakeDamageWhenVehicleCrashes: 250;
};

export const Permission: {
    readonly All: number;
    readonly Clipboard: number;
    readonly CLIPBOARD_ACCESS: number;
    readonly EXTENDED_VOICE_API: number;
    readonly Microphone: number;
    readonly None: number;
    readonly NONE: number;
    readonly SCREEN_CAPTURE: number;
    readonly ScreenCapture: number;
    readonly WebRTC: number;
    readonly WEBRTC: number;
};

export const PermissionState: {
    readonly Allowed: number;
    readonly Denied: number;
    readonly Failed: number;
    readonly Unspecified: number;
};

export class Player {
    private constructor();
    /** The local player first (once it has an id), then every other player in this client's snapshot; on the native path only those whose ped is in GTA. One object per player: the same one on every read, in events and in lookups, reading the newest snapshot. */
    static readonly all: Array<Player | PlayerLocal>;
    /** The number of Player.all. */
    static readonly count: number;
    /** Player.local for its id, else a new Player for this player; null when this client has no such player. The object follows the player: later snapshots show in it, and valid turns false once the snapshots stop listing the player. */
    static get(id: number): Player | PlayerLocal | null;
    /** The same as Player.get. */
    static getByID(id: number): Player | PlayerLocal | null;
    /** The same as Player.get: on the client the remote id is the server id. */
    static getByRemoteID(id: number): Player | PlayerLocal | null;
    /** The player whose ped has this GTA handle: the local player or a streamed-in remote one; null for any other handle. */
    static getByScriptID(scriptID: number): Player | PlayerLocal | null;
    /** The local player: always the same object, its values updated every 50 ms while in the game. */
    static readonly local: PlayerLocal;
    /** The remote players of Player.all whose isStreamedIn is true: the server streams them to this client; the local player is not included. */
    static readonly streamedIn: Player[];
    /** Where the player aims, from the newest snapshot: the point where their crosshair meets the world, as their client reports it while they aim or shoot. {0, 0, 0} while an entity is the target (entityAimOffset tells where on it), and when no aim is known. On the native path the server passes it on at most ten times a second while they aim, and a stop once. */
    readonly aimPos: Vector3Like;
    /** The alpha of the player's ped (GET_ENTITY_ALPHA, 0..255) by the newest snapshot; 255 when the ped is not in GTA. */
    readonly alpha: number;
    /** Armour by the newest snapshot: the synced value on the old path, the ped's GET_PED_ARMOUR on the native path; a native-path item without it reads its ped's in GTA at once (GET_PED_ARMOUR), and 0 only when neither is known. */
    readonly armour: number;
    /** Attaches the player's ped in this client's GTA to a bone of another entity (an object with scriptID, or a GTA handle) with ATTACH_ENTITY_TO_ENTITY, the rotation in radians (GTA gets degrees); useSoftPinning, collision and fixedRot default to false. Resolves true once GTA ran it, false when either has no GTA entity here or GTA refused (logged). */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Visual front-to-back multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyDepth: number;
    /** Body shape on supported freemode models, 0.85–1.15. Defaults to 1. Independent of width and depth. Only affects this client. Wait for the ped to spawn. */
    bodyShape: number;
    /** Visual width multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyWidth: number;
    /** The server's collision flag for the player by the newest snapshot; true when the server sent none. */
    readonly collision: boolean;
    /** Ammo of the weapon in hand: on the old path as the player's client reports it, from the newest snapshot; on the native path GET_AMMO_IN_PED_WEAPON of GTA's copy of the ped on each read while in the game. */
    readonly currentAmmo: number;
    /** The hash of the weapon in hand: on the old path from the newest snapshot, on the native path GET_SELECTED_PED_WEAPON of GTA's copy of the ped on each read while in the game. */
    readonly currentWeapon: number;
    /** Component hashes of the weapon in hand, a new array on each read: on the old path from the newest snapshot; on the native path every component GTA knows the weapon takes that GTA's copy of the ped has, read while in the game (which of eight common attachments it has, on a build where GTA's component list is not found). hasWeaponComponent asks GTA about any component. */
    readonly currentWeaponComponents: number[];
    /** The tint of the weapon in hand: on the old path from the newest snapshot, on the native path GET_PED_WEAPON_TINT_INDEX of GTA's copy of the ped on each read while in the game. */
    readonly currentWeaponTintIndex: number;
    /** Removes a key of this client's own metadata of the player (setMeta) and fires metaChange (player, key, undefined, old value); a missing key does nothing. */
    deleteMeta(key: string): void;
    /** Removes the key from this client's copy of the player's stream-synced metadata, without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteStreamSyncedMetaData(key: string): void;
    /** Removes the key from this client's copy of the player's synced metadata, without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteSyncedMetaData(key: string): void;
    /** Refuses at once with a warning: this is the server's entity, destroyed on the server; a client script destroys only its own local objects (LocalVehicle and the like have their own destroy). Nothing in the game is changed. */
    destroy(): void;
    /** Detaches the player's ped in this client's GTA (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves true once the call ran, false without a ped or when it failed. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** The player's dimension by the newest snapshot. On the native path it is the one of their stream-in (a change that keeps them visible is not seen), 0 without one. Assigning keeps a dimension for this client's scripts (a number is truncated to an integer, anything else is 0): it reads back until the server changes the entity's dimension or the entity leaves; what GTA shows here and what the server streams stay by the server's dimension. */
    get dimension(): number;
    set dimension(value: number);
    /** The entity the player aims at, from the newest snapshot: the one this client knows by the server's id, else the native vehicle or NPC bound to GTA's object id their client named; null for none or one this client does not know. */
    readonly entityAimingAt: Player | PlayerLocal | Vehicle | Ped | Object | VirtualEntity | null;
    /** Where the aim meets entityAimingAt: the aim point minus the target's position, in world axes as on the server's Player; {0, 0, 0} without a target. */
    readonly entityAimOffset: Vector3Like;
    /** Whether this client's GTA has the player's ped: a ped handle that the newest snapshot found existing (DOES_ENTITY_EXIST); false while the player is not streamed in and once the snapshots stop listing them. */
    exists(): boolean;
    /** Asks GTA now whether the ped of this object's handle exists (DOES_ENTITY_EXIST): false without a handle, null when the game does not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** The voice filter this client applies to the player (getVoiceFilter): the AudioFilter object that was assigned, or null. Assigning an AudioFilter sets it (addVoiceFilter), null removes it; any other value throws a TypeError (addVoiceFilter still takes a hash). */
    get filter(): AudioFilter | null;
    set filter(value: AudioFilter | null);
    /** Whether the player's weapon flashlight is on: on the old path from the newest snapshot, on the native path IS_FLASH_LIGHT_ON of GTA's copy of the ped on each read while in the game. */
    readonly flashlightActive: boolean;
    /** How the player moves: 0 still, 1 walking, 2 running, 3 sprinting; not a speed (the server's forwardSpeed carries the same value). On the old path as their client reports it, from the newest snapshot; on the native path read from GTA's copy of the ped while in the game (IS_PED_SPRINTING, IS_PED_RUNNING, IS_PED_WALKING, else from its speed). */
    readonly forwardSpeed: number;
    /** Freezes or unfreezes the player's ped in this client's GTA (FREEZE_ENTITY_POSITION); resolves true once the call ran, false without a ped or when it failed. frozen does not change: it is the server's flag. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** The server's frozen flag for the player by the newest snapshot; false when the server sent none. freezePosition does not change it. Assigning freezes or frees this client's GTA copy (FREEZE_ENTITY_POSITION); the value assigned reads back until the server changes its own flag or the entity leaves. */
    get frozen(): boolean;
    set frozen(value: boolean);
    /** A value of this client's own metadata of the player (setMeta), a copy of what was set; undefined for none. Kept while the player stays in this client's snapshot; dropped when they leave it or the session ends. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerMeta, K>;
    /** The keys of this client's own metadata of the player (setMeta); getMetaKeys is the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Resolves speed at once (by the newest snapshot); it does not ask GTA. */
    getSpeedAsync(): Promise<number>;
    /** A value of the player's stream-synced metadata (setStreamSyncedMeta on the server), server references turned into this client's objects; undefined for none. Lost when the player leaves this client's snapshot. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>;
    /** The same as getStreamSyncedMeta. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>;
    /** The keys of the player's stream-synced metadata on this client; getStreamSyncedMetaKeys is the same. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The same as getStreamSyncedMetaDataKeys. */
    getStreamSyncedMetaKeys(): string[];
    /** A value of the player's synced metadata (setSyncedMeta on the server), server references turned into this client's objects; undefined for none. Kept while the player is out of streaming range. Emptied when the session ends. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** The same as getSyncedMeta. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** The keys of the player's synced metadata on this client. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** The same as getSyncedMeta. */
    getVariable<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** currentWeaponTintIndex when the weapon (a hash or name) is the one in hand, else 0. */
    getWeaponTintIndex(weapon: number | string): number;
    /** Whether this client's own metadata of the player (setMeta) has the key. */
    hasMeta(key: string): boolean;
    /** Whether the player's stream-synced metadata has the key on this client. */
    hasStreamSyncedMeta(key: string): boolean;
    /** The same as hasStreamSyncedMeta. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether the player's synced metadata has the key on this client. */
    hasSyncedMeta(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasVariable(key: string): boolean;
    /** Whether the weapon (a hash or name) is the one in hand and has the component (a hash or name): on the old path whether currentWeaponComponents lists it; on the native path HAS_PED_GOT_WEAPON_COMPONENT of GTA's copy of the ped while in the game, for any component. */
    hasWeaponComponent(weapon: number | string, component: number | string): boolean;
    /** The z rotation in degrees by the newest snapshot; 0 without one. */
    readonly heading: number;
    /** Where the player's head looks, in radians as every rotation, a new Vector3 on each read. On the native path the world rotation of the head bone (SKEL_Head) of GTA's copy of the ped, read while in the game ({0, 0, 0} where GTA does not answer). On the old path what their client reports, from the newest snapshot: the rotation of their gameplay camera. */
    readonly headRot: Vector3Like;
    /** Health by the newest snapshot: the synced value on the old path, the ped's GET_ENTITY_HEALTH on the native path; a native-path item without it reads its ped's in GTA at once (GET_ENTITY_HEALTH), and 0 only when neither is known. */
    readonly health: number;
    /** The player's server id; after this player leaves a new one may get the same id. */
    readonly id: number;
    /** Whether the server made the player invincible, from the newest snapshot; false until the server's vitals of the player have reached this client. */
    readonly invincible: boolean;
    /** Whether the player aims or shoots: on the old path as their client reports it, from the newest snapshot; on the native path an on-foot aim task (GET_IS_TASK_ACTIVE 4) or IS_PED_SHOOTING of GTA's copy of the ped on each read while in the game. */
    readonly isAiming: boolean;
    /** Whether the player crouches, which in GTA is stealth movement (the same as isStealthy): on the old path as their client reports it, from the newest snapshot; on the native path GET_PED_STEALTH_MOVEMENT of GTA's copy of the ped on each read while in the game. */
    readonly isCrouching: boolean;
    /** Whether the player's ped is dead (IS_ENTITY_DEAD) by the newest snapshot; without a ped, the dead state flag, which the native path does not carry. */
    readonly isDead: boolean;
    /** Resolves isDead at once; it does not ask GTA. */
    isDeadAsync(): Promise<boolean>;
    /** Whether the player is getting into a vehicle: on the old path as their client reports it, from the newest snapshot; on the native path IS_PED_GETTING_INTO_A_VEHICLE of GTA's copy of the ped on each read while in the game. */
    readonly isEnteringVehicle: boolean;
    /** Whether the player is in cover: on the old path as their client reports it, from the newest snapshot; on the native path IS_PED_IN_COVER of GTA's copy of the ped on each read while in the game. */
    readonly isInCover: boolean;
    /** Whether the player is in melee combat: on the old path as their client reports it, from the newest snapshot; on the native path IS_PED_IN_MELEE_COMBAT or IS_PED_PERFORMING_MELEE_ACTION of GTA's copy of the ped on each read while in the game. */
    readonly isInMelee: boolean;
    /** Whether the player is in ragdoll: on the old path as their client reports it, from the newest snapshot; on the native path IS_PED_RAGDOLL or IS_PED_RUNNING_RAGDOLL_TASK of GTA's copy of the ped on each read while in the game. */
    readonly isInRagdoll: boolean;
    /** Whether the player is jumping: on the old path as their client reports it, from the newest snapshot; on the native path IS_PED_JUMPING of GTA's copy of the ped on each read while in the game. */
    readonly isJumping: boolean;
    /** Whether the player is getting out of a vehicle: on the old path as their client reports it, from the newest snapshot; on the native path an exit task in a vehicle (GET_IS_TASK_ACTIVE 2 or 167) or IS_PED_JUMPING_OUT_OF_VEHICLE of GTA's copy of the ped on each read while in the game. */
    readonly isLeavingVehicle: boolean;
    /** Whether the player is on a ladder: on the native path GTA's ladder task (GET_IS_TASK_ACTIVE type 1, CTaskClimbLadder) of GTA's copy of the ped on each read while in the game; on the old path the flag their client reports, from the newest snapshot, which is IS_PED_CLIMBING (a fence or wall climbed over counts too). */
    readonly isOnLadder: boolean;
    /** Whether the player is in free fall or under a parachute: on the old path as their client reports it, from the newest snapshot; on the native path GET_PED_PARACHUTE_STATE 0–2 of GTA's copy of the ped on each read while in the game. */
    readonly isParachuting: boolean;
    /** Whether the player is reloading: on the old path as their client reports it, from the newest snapshot; on the native path IS_PED_RELOADING of GTA's copy of the ped on each read while in the game. */
    readonly isReloading: boolean;
    /** False for the local player (Player.local), true for every other player. */
    readonly isRemote: boolean;
    /** Whether the player is shooting: on the old path as their client reports it, from the newest snapshot; on the native path IS_PED_SHOOTING of GTA's copy of the ped on each read while in the game. */
    readonly isShooting: boolean;
    /** Whether the player's ped is in this client's GTA (scriptID is not 0), by the newest snapshot. */
    readonly isSpawned: boolean;
    /** Whether the player moves in stealth mode: on the old path as their client reports it, from the newest snapshot; on the native path GET_PED_STEALTH_MOVEMENT of GTA's copy of the ped on each read while in the game. */
    readonly isStealthy: boolean;
    /** Whether the player is in streaming range of this client by the newest snapshot and their ped was not found gone; false once the snapshots stop listing the player. */
    readonly isStreamedIn: boolean;
    /** Whether this client hears the player talking now (a voice frame within the last 450 ms), updated with each snapshot. */
    readonly isTalking: boolean;
    /** The player's maximum armour from the newest snapshot, as the server set it; 100 until the server's vitals of the player have reached this client. */
    readonly maxArmour: number;
    /** The player's maximum health from the newest snapshot, as the server set it. Before the server's vitals of the player reach this client: 200 on the old path, and on the native path GET_ENTITY_MAX_HEALTH of GTA's copy of the ped, read on each access while in the game. */
    readonly maxHealth: number;
    /** A new plain object of this client's own metadata of the player (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomPlayerMeta>;
    /** The loudness 0..1 of the player's last voice frame this client got, 0 when none came within 150 ms; updated with each snapshot. */
    readonly micLevel: number;
    /** The player's model hash by the newest snapshot (on the native path, the model of their ped). */
    readonly model: number;
    /** The player's speed in m/s: on the old path as their client reports it, from the newest snapshot; on the native path GET_ENTITY_SPEED of GTA's copy of the ped on each read while in the game. speed reads the ped itself. */
    readonly moveSpeed: number;
    /** The player's name as the server sent it; "" when this client got none (the native path without a stream-in). */
    readonly name: string;
    /** The model of the player's ped in GTA (GET_ENTITY_MODEL) by the newest snapshot; 0 without a ped. */
    readonly nativeModel: number;
    /** The player itself, the same object Player.get gives; null once the player is gone. */
    readonly netOwner: Player | null;
    /** How loud this client plays the player in non-spatial voice channels, 0..2 (1 by default); assigning is setVoiceNonSpatialVolume. */
    nonSpatialVolume: number;
    /** The position by the newest snapshot: the ped's own when it is in GTA, else the last synced one; {0, 0, 0} without one. */
    readonly pos: Vector3;
    /** The same as id. */
    readonly remoteId: number;
    /** The same as id. */
    readonly remoteID: number;
    /** Resets the alpha of the player's ped in this client's GTA (RESET_ENTITY_ALPHA); resolves true once the call ran, false without a ped or when it failed. */
    resetAlpha(): Promise<boolean>;
    /** The rotation in radians, by the newest snapshot; {0, 0, 0} without one. */
    readonly rot: Vector3;
    /** Visual height multiplier, 0.1–10. Defaults to 1. Keeps bodyWidth, bodyDepth and bodyShape unchanged. Values outside this range throw RangeError. A local assignment lasts until the next server size change or a new ped. */
    scale: number;
    /** The GTA handle of the player's ped by the newest snapshot; 0 when it is not in this client's GTA and once the snapshots stop listing the player. */
    readonly scriptID: number;
    /** The player's seat: 1 the driver's, 2 and up the passengers', 0 outside a vehicle. On the old path from the newest snapshot; on the native path the seat of GTA's copy of the ped in the vehicle it is in, read while in the game; for the local player in a LocalVehicle its seat there, read while in the game. */
    readonly seat: number;
    /** Sets the alpha of the player's ped in this client's GTA (SET_ENTITY_ALPHA, clamped to 0–255 and made whole); resolves true once the call ran, false without a ped or when it failed. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Sets height (0.1–10), width, depth and optional shape (0.85–1.15) together. Omitting shape resets it to 1. parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. An out-of-range value throws RangeError before any change. Collision stays unchanged. Only affects this client. Wait for the ped to spawn. */
    setBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** Turns collision of the player's ped in this client's GTA on or off (SET_ENTITY_COLLISION, keepPhysics true by default); resolves true once the call ran, false without a ped or when it failed. collision does not change: it is the server's flag. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Sets client-local data by key or object and fires `metaChange`. Remote player data lasts while that player remains in the snapshot. Local player data lasts for the session. Values are copied except entity and function references. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomPlayerMeta>): void;
    /** Resolves false and warns: a remote player's position is the server's. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Resolves false and warns: a remote player's rotation is the server's. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Writes the value into this client's copy of the player's stream-synced metadata, without an event; getStreamSyncedMeta returns it as given. A client cannot change the server's data: nothing is sent, and the server's next change of the key replaces it. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>): void;
    /** Shows or hides the player's ped in this client's GTA (SET_ENTITY_VISIBLE); resolves true once GTA ran it, false without a ped here or when GTA refused. The server's next visibility change for the player, or on the native path the sync of the ped by its owner, puts theirs back. */
    setVisible(visible: boolean): Promise<boolean>;
    /** How loud this client plays the player in spatial voice channels, 0..2 (1 by default); assigning is setVoiceSpatialVolume. */
    spatialVolume: number;
    /** Speed in m/s by the newest snapshot: the ped's GET_ENTITY_SPEED, or moveSpeed when that is 0 or the ped is not in GTA. */
    readonly speed: number;
    /** The player's velocity: on the old path as their client reports it, from the newest snapshot; on the native path GET_ENTITY_VELOCITY of GTA's copy of the ped on each read while in the game. */
    readonly speedVector: Vector3Like;
    /** Sideways speed in m/s while strafing, else 0: on the old path as the player's client reports it, from the newest snapshot; on the native path worked out the same way from GTA's copy of the ped while in the game (IS_PED_STRAFING, its velocity along the right of its heading). */
    readonly strafeSpeed: number;
    /** Whether the player is in streaming range of this client by the newest snapshot; false once the snapshots stop listing the player. */
    readonly streamed: boolean;
    /** A new plain object of the player's stream-synced metadata on this client on each read. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomPlayerStreamSyncedMeta>;
    /** Where the server last accepted another player on foot, apart from where GTA draws the ped (pos), up to 10 times a second. null while there is no such position newer than half a second: in a vehicle, dead or just respawned. undefined for the local player and when the server does not send it. */
    readonly syncPos: Vector3Like | null | undefined;
    /** A JSON text of the player's state flags, animation hashes, vehicle id and seat (GTA's seat index), by the newest snapshot; on the native path the flags and hashes are 0, the vehicle null and the seat -1. */
    readonly taskData: string;
    /** 0 (BaseObjectType.Player). */
    readonly type: 0;
    /** Whether this client still has the player: the newest snapshot lists them (the same player, not another one under the id) and did not find their ped gone. It turns false once the snapshots stop listing the player. */
    readonly valid: boolean;
    /** The vehicle the player sits in, null outside one: on the old path from the newest snapshot; on the native path the server's vehicle (old-path or native) that GTA's copy of the ped is in, read while in the game. For the local player a LocalVehicle too: the one GTA has the ped in, read while in the game, when the snapshot names no server vehicle. */
    readonly vehicle: Vehicle | LocalVehicle | null;
    /** Whether the player's ped is visible (IS_ENTITY_VISIBLE) by the newest snapshot; without a ped, the server's flag, true when it sent none. */
    readonly visible: boolean;
}

/** Runtime path: `varion.Player.local` */
export class PlayerLocal {
    /** Not a constructor: the type of `varion.Player.local`, the local player, the only object of its kind. */
    private constructor();
    /** Where the crosshair meets the world while the local player aims or shoots (GTA's line test from the gameplay camera; the point 1000 m along it when it meets nothing), updated every 50 ms while in the game. {0, 0, 0} while an entity is the target (entityAimOffset tells where on it), and while not aiming. */
    readonly aimPos: Vector3Like;
    /** The alpha of the local ped in GTA (GET_ENTITY_ALPHA, 0..255) on each read while in the game; 255 without a ped. */
    readonly alpha: number;
    /** Ammo in the clip of the weapon in hand (GET_AMMO_IN_CLIP); -1 while it is not read (no weapon, or the weapon just changed); updated every 50 ms while in the game. */
    readonly ammoInClip: number;
    /** Armour (GET_PED_ARMOUR, clamped to 0..maxArmour); 0 before the first snapshot, then updated every 50 ms while in the game. */
    readonly armour: number;
    /** Attaches the local player's ped in this client's GTA to a bone of another entity (an object with scriptID, or a GTA handle) with ATTACH_ENTITY_TO_ENTITY, the rotation in radians (GTA gets degrees); useSoftPinning, collision and fixedRot default to false. Resolves true once GTA ran it, false when either has no GTA entity here or GTA refused (logged). */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Visual front-to-back multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyDepth: number;
    /** Body shape on supported freemode models, 0.85–1.15. Defaults to 1. Independent of width and depth. Only affects this client. Wait for the ped to spawn. */
    bodyShape: number;
    /** Visual width multiplier, 0.85–1.15. Defaults to 1. Only affects this client. Wait for the ped to spawn. */
    bodyWidth: number;
    /** Ends this resource’s preview and restores the latest server proportions, or the defaults if unset. Call when closing the editor. */
    clearBodyScalePreview(): void;
    /** Whether the local ped collides: in the game GTA's GET_ENTITY_COLLISION_DISABLED for it, so setCollision shows here; without a ped, and outside the game, the server's flag (true when it sent none). */
    readonly collision: boolean;
    /** Total ammo of the weapon in hand (GET_AMMO_IN_PED_WEAPON); updated every 50 ms while in the game. */
    readonly currentAmmo: number;
    /** The hash of the weapon in hand (GET_SELECTED_PED_WEAPON); 0 before the first snapshot, then updated every 50 ms while in the game. weapon is the same. */
    readonly currentWeapon: number;
    /** Every component GTA knows the weapon in hand takes that the local ped has, as the client engine checks them at most once a second; a new array on each read. On a build where GTA's component list is not found, which of eight common attachments (suppressors, flashlights, scopes) it has. */
    readonly currentWeaponComponents: number[];
    /** The WeaponData of the weapon in hand (one object per weapon kind); null when GTA has no weapon info for it, or outside the game. */
    readonly currentWeaponData: WeaponData | null;
    /** The tint of the weapon in hand (GET_PED_WEAPON_TINT_INDEX, 0..7), re-checked at most once a second. */
    readonly currentWeaponTintIndex: number;
    /** Removes a key of this client's own metadata of the local player (setMeta) and fires metaChange (Player.local, key, undefined, old value); a missing key does nothing. */
    deleteMeta(key: string): void;
    /** Removes the key from this client's copy of the player's stream-synced metadata, without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteStreamSyncedMetaData(key: string): void;
    /** Removes the key from this client's copy of the player's synced metadata, without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteSyncedMetaData(key: string): void;
    /** Logs a warning immediately and returns nothing. Only the server can remove this entity. */
    destroy(): void;
    /** Detaches the local player's ped (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves true once the call ran, false without a ped or when it failed. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** The local player's dimension as the server set it: updated with each snapshot and at once when the server changes it; 0 before. */
    readonly dimension: number;
    /** The entity the local player free-aims at: while in the game GTA's answer on each read (GET_ENTITY_PLAYER_IS_FREE_AIMING_AT), found by its handle among every entity this client knows -- players, server entities, native vehicles and NPCs, local entities; null for none or one it does not know. Elsewhere the id the client engine reports while aiming or shooting (old-path entities only). */
    readonly entityAimingAt: Player | PlayerLocal | Vehicle | Ped | Object | VirtualEntity | LocalVehicle | LocalPed | LocalObject | null;
    /** Where the aim meets entityAimingAt: the aim point minus the target's position, in world axes; {0, 0, 0} without a target. */
    readonly entityAimOffset: Vector3Like;
    /** Whether the local player's ped exists in GTA: the local player has an id and a ped handle (scriptID is not 0). */
    exists(): boolean;
    /** Asks GTA now whether the ped of the local player exists (DOES_ENTITY_EXIST): false without a handle, null when the game does not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** The voice filter this client keeps for the local player's id (getVoiceFilter), as for every Player; assigning an AudioFilter or its hash sets it, null removes it. */
    get filter(): AudioFilter | null;
    set filter(value: AudioFilter | number | null);
    /** Whether the weapon flashlight is on (IS_FLASH_LIGHT_ON); updated every 50 ms while in the game. */
    readonly flashlightActive: boolean;
    /** How the local player moves: 0 still, 1 walking, 2 running, 3 sprinting; not a speed: the client engine sends this value to the server and other players under this name. Updated every 50 ms while in the game. */
    readonly forwardSpeed: number;
    /** Freezes or unfreezes the local player's ped (FREEZE_ENTITY_POSITION); resolves true once the call ran, false without a ped or when it failed. frozen does not change: it is the server's flag. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** The server's frozen flag for the local player, false when it sent none; assigning freezes or frees the local ped (FREEZE_ENTITY_POSITION) and reads back until the server changes its flag. GTA has no getter for a frozen position, so freezePosition here does not show in it. */
    get frozen(): boolean;
    set frozen(value: boolean);
    /** A value of this client's own metadata of the local player (setMeta) as it was set; undefined for none. Kept until the session ends. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomLocalPlayerMeta, K>;
    /** The keys of this client's own metadata of the local player (setMeta); getMetaKeys is the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Resolves speed at once; it does not ask GTA. */
    getSpeedAsync(): Promise<number>;
    /** A value of the local player's stream-synced metadata (setStreamSyncedMeta on the server), server references turned into this client's objects; undefined for none. Emptied when the session ends. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>;
    /** The same as getStreamSyncedMeta. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>;
    /** The keys of the local player's stream-synced metadata on this client; getStreamSyncedMetaKeys is the same. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The same as getStreamSyncedMetaDataKeys. */
    getStreamSyncedMetaKeys(): string[];
    /** A value of the local player's synced metadata (setSyncedMeta on the server), server references turned into this client's objects; undefined for none. Emptied when the session ends. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** The same as getSyncedMeta. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** The keys of the local player's synced metadata on this client. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** The same as getSyncedMeta. */
    getVariable<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** Ammo of a weapon the server gave the player (a hash or name) as the client tracks it, the grant minus what GTA spent; 0 for infinite ammo or a weapon not given. */
    getWeaponAmmo(weapon: number | string): number;
    /** The components the server added to a weapon it gave the player (a hash or name); [] for a weapon not given. */
    getWeaponComponents(weapon: number | string): number[];
    /** currentWeaponTintIndex when the weapon (a hash or name) is the one in hand, else 0. */
    getWeaponTintIndex(weapon: number | string): number;
    /** Whether this client's own metadata of the local player (setMeta) has the key. */
    hasMeta(key: string): boolean;
    /** Whether the local player's stream-synced metadata has the key on this client. */
    hasStreamSyncedMeta(key: string): boolean;
    /** The same as hasStreamSyncedMeta. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether the local player's synced metadata has the key on this client. */
    hasSyncedMeta(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasVariable(key: string): boolean;
    /** Whether the server gave the player this weapon (a hash or name) and has not taken it back; weapons picked up in GTA do not count. */
    hasWeapon(weapon: number | string): boolean;
    /** Whether the weapon (a hash or name) is the one in hand and has the component (a hash or name): in the game GTA's HAS_PED_GOT_WEAPON_COMPONENT for the local ped, for any component; elsewhere whether currentWeaponComponents lists it. */
    hasWeaponComponent(weapon: number | string, component: number | string): boolean;
    /** Its heading in degrees: rot.z of the newest snapshot. */
    readonly heading: number;
    /** Where the local ped's head looks, in radians as every rotation: the world rotation of its head bone (SKEL_Head) on each read while in the game. Elsewhere what the client engine reports every 50 ms: the gameplay camera's rotation. */
    readonly headRot: Vector3Like;
    /** Health (GET_ENTITY_HEALTH, clamped to 0..maxHealth); 200 before the first snapshot, and that read warns once. Then updated every 50 ms while in the game. */
    readonly health: number;
    /** The local player's server id; 0 before the first snapshot. */
    readonly id: number;
    /** The interior the local ped is in (GET_INTERIOR_FROM_ENTITY), 0 outside; updated every 50 ms while in the game. */
    readonly interiorId: number;
    /** Whether the server made the local player invincible (its vitals of the player); false until they came. */
    readonly invincible: boolean;
    /** Whether the local player free-aims (IS_PLAYER_FREE_AIMING) or shoots; updated every 50 ms while in the game. */
    readonly isAiming: boolean;
    /** GTA's stealth movement of the local ped (GET_PED_STEALTH_MOVEMENT), the same as isStealthy: GTA's crouch is its stealth mode. Updated every 50 ms while in the game. */
    readonly isCrouching: boolean;
    /** Whether the local ped is dead (IS_ENTITY_DEAD); updated every 50 ms while in the game. */
    readonly isDead: boolean;
    /** Resolves isDead at once; it does not ask GTA. */
    isDeadAsync(): Promise<boolean>;
    /** Whether the local ped is getting into a vehicle (IS_PED_GETTING_INTO_A_VEHICLE); updated every 50 ms while in the game. */
    readonly isEnteringVehicle: boolean;
    /** Whether the local ped is in cover (IS_PED_IN_COVER); updated every 50 ms while in the game. */
    readonly isInCover: boolean;
    /** Whether the local ped is in melee combat or performs a melee action; updated every 50 ms while in the game. */
    readonly isInMelee: boolean;
    /** Whether the local ped is in ragdoll (IS_PED_RAGDOLL or a running ragdoll task); updated every 50 ms while in the game. */
    readonly isInRagdoll: boolean;
    /** Whether the local ped is jumping (IS_PED_JUMPING); updated every 50 ms while in the game. */
    readonly isJumping: boolean;
    /** Whether the local ped is in a vehicle with its exit task running or jumping out; updated every 50 ms while in the game. */
    readonly isLeavingVehicle: boolean;
    /** Whether the local ped is on a ladder: GTA's ladder task (GET_IS_TASK_ACTIVE type 1, CTaskClimbLadder) on each read while in the game, so climbing over a fence or wall does not count. Elsewhere the client engine's flag, updated every 50 ms, which is IS_PED_CLIMBING. */
    readonly isOnLadder: boolean;
    /** Whether the local ped is in free fall, under an open canopy or landing (GET_PED_PARACHUTE_STATE 0..2); updated every 50 ms while in the game. */
    readonly isParachuting: boolean;
    /** Whether the local ped is reloading (IS_PED_RELOADING); updated every 50 ms while in the game. */
    readonly isReloading: boolean;
    /** Always false: this is the local player. */
    readonly isRemote: false;
    /** Whether the local ped is shooting (IS_PED_SHOOTING); updated every 50 ms while in the game. */
    readonly isShooting: boolean;
    /** Whether the local ped's GTA handle is known (scriptID is not 0). */
    readonly isSpawned: boolean;
    /** Whether the local ped moves in stealth mode (GET_PED_STEALTH_MOVEMENT); updated every 50 ms while in the game. */
    readonly isStealthy: boolean;
    /** The same as valid: whether the local player has a server id. */
    readonly isStreamedIn: boolean;
    /** Whether the first snapshot of the local player has come; before it the other values are seeded defaults (health 200, position {0, 0, 0}). */
    readonly isSynced: boolean;
    /** Whether this client sends the microphone now (a frame within the last 450 ms), updated with each snapshot. */
    readonly isTalking: boolean;
    /** The maximum armour the server set for the local player; 100 before the first snapshot. A snapshot without it keeps the last known value. */
    readonly maxArmour: number;
    /** The maximum health the server set for the local player; 200 before the first snapshot. A snapshot without it keeps the last known value. */
    readonly maxHealth: number;
    /** The most stamina it can have: CPlayerInfo's in GTA (100 on a build where its offset is not found). Assigning writes it at once and cuts the stamina down to it; 0 or less throws a RangeError, a write GTA refused is logged. */
    maxStamina: number;
    /** This client's own metadata of the local player (setMeta) as a new object on each read. */
    readonly metaData: CustomMetaValues<ICustomLocalPlayerMeta>;
    /** The loudness 0..1 of the last microphone frame this client sent, 0 when none within 150 ms; updated with each snapshot. */
    readonly micLevel: number;
    /** The model hash of the local ped (GET_ENTITY_MODEL); 0 before the first snapshot, then updated every 50 ms while in the game. */
    readonly model: number;
    /** Speed in m/s (GET_ENTITY_SPEED); updated every 50 ms while in the game. speed is the same. */
    readonly moveSpeed: number;
    /** The name this client joined the server with; "" before it joined. */
    readonly name: string;
    /** The model of the local ped in GTA (GET_ENTITY_MODEL) on each read while in the game; the snapshot's model without a ped. */
    readonly nativeModel: number;
    /** The local player itself. */
    readonly netOwner: PlayerLocal;
    /** The non-spatial voice volume this client keeps for the local player's id, 0..2 (1 by default), as for every Player; a client never plays its own voice. */
    nonSpatialVolume: number;
    /** Position (GET_ENTITY_COORDS), updated every 50 ms while in the game; {0, 0, 0} before the first snapshot, and that read warns once. Assigning a vector of finite x, y and z (else a TypeError) moves the local ped there (SET_ENTITY_COORDS, as setPos), and the next read returns it. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Previews height (0.1–10), width, depth and optional shape (0.85–1.15) locally. Omitting shape previews the default shape (1). parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. Overrides server changes until cleared, the resource stops or the session ends. */
    previewBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** The same as id. */
    readonly remoteId: number;
    /** The same as id. */
    readonly remoteID: number;
    /** Resets the alpha of the local player's ped (RESET_ENTITY_ALPHA); resolves true once the call ran, false without a ped or when it failed. */
    resetAlpha(): Promise<boolean>;
    /** Rotation in radians (GET_ENTITY_ROTATION gives degrees); {0, 0, 0} before the first snapshot, then updated every 50 ms while in the game. Assigning radians (finite x, y and z, else a TypeError) turns the local ped (SET_ENTITY_ROTATION in degrees, order 2), and the next read returns it. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** Visual height multiplier, 0.1–10. Defaults to 1. Keeps bodyWidth, bodyDepth and bodyShape unchanged. Values outside this range throw RangeError. A local assignment lasts until the next server size change or a new ped. */
    scale: number;
    /** The GTA handle of the local ped; 0 before it is known. */
    readonly scriptID: number;
    /** The local player's seat: 1 the driver's, 2 and up the passengers', 0 outside a vehicle; updated every 50 ms while in the game. */
    readonly seat: number;
    /** Sets the alpha of the local player's ped (SET_ENTITY_ALPHA, clamped to 0–255 and made whole); resolves true once the call ran, false without a ped or when it failed. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Sets height (0.1–10), width, depth and optional shape (0.85–1.15) together. Omitting shape resets it to 1. parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. An out-of-range value throws RangeError before any change. Collision stays unchanged. Only affects this client. Wait for the ped to spawn. */
    setBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** Turns collision of the local player's ped on or off (SET_ENTITY_COLLISION, keepPhysics true by default); resolves true once the call ran, false without a ped or when it failed. collision does not change: it is the server's flag. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Sets a key of this client's own metadata of the local player, or each key of an object, and fires metaChange (Player.local, key, value, old value). Not synced. Kept until the session ends. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomLocalPlayerMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomLocalPlayerMeta>): void;
    /** Teleports the local player's ped (SET_ENTITY_COORDS, clearing the area); resolves true once the call ran, false without a ped or when it failed (logging an error). */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Sets the rotation of the local player's ped in radians (SET_ENTITY_ROTATION takes degrees, order 2); resolves true once the call ran, false without a ped or when it failed (logging an error). */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Writes the value into this client's copy of the player's stream-synced metadata, without an event; getStreamSyncedMeta returns it as given. A client cannot change the server's data: nothing is sent, and the server's next change of the key replaces it. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>): void;
    /** Shows or hides the local player's ped (SET_ENTITY_VISIBLE); resolves true once GTA ran it, false without a ped or when GTA refused. visible reads it in the game; the server's next visibility change for the player applies its own. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Pauses applying and uploading clothes and props for a local fitting. Call with false from the same resource to restore the latest server outfit for the same model. Stops automatically on resource stop or disconnect. Independent of body shape preview. */
    setWardrobePreview(active: boolean): void;
    /** The spatial voice volume this client keeps for the local player's id, 0..2 (1 by default), as for every Player; a client never plays its own voice. */
    spatialVolume: number;
    /** Speed in m/s (GET_ENTITY_SPEED), the same as moveSpeed; updated every 50 ms while in the game. */
    readonly speed: number;
    /** The local ped's velocity (GET_ENTITY_VELOCITY); updated every 50 ms while in the game. */
    readonly speedVector: Vector3Like;
    /** Its stamina: CPlayerInfo's in GTA, read every 50 ms while in the game (on a build where its offset is not found, the sprint stamina left, 0..100). Assigning writes it into GTA at once, cut to 0..maxStamina, and reads back at once; a value that is not a number throws a TypeError, a write GTA refused is logged. */
    stamina: number;
    /** Sideways speed in m/s while strafing, -10..10, else 0; updated every 50 ms while in the game. */
    readonly strafeSpeed: number;
    /** The same as isStreamedIn: whether the local player has a server id. */
    readonly streamed: boolean;
    /** The local player's stream-synced metadata on this client as a new object on each read. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomPlayerStreamSyncedMeta>;
    /** A JSON text of the local player's state flags (the bits this client syncs, from the same readings), animation hashes 0, and its vehicle id and GTA seat index (null and -1 on foot). */
    readonly taskData: string;
    /** 0 (BaseObjectType.Player). */
    readonly type: 0;
    /** Whether the local player has a server id (from the first snapshot on). */
    readonly valid: boolean;
    /** The vehicle the local ped sits in, an old-path Vehicle or a NativeVehicle; null outside one; updated every 50 ms while in the game. */
    readonly vehicle: Vehicle | NativeVehicle | null;
    /** Whether the local ped is visible: in the game GTA's IS_ENTITY_VISIBLE for it, so setVisible shows here; without a ped, and outside the game, the server's flag (true when it sent none). */
    readonly visible: boolean;
    /** The same as currentWeapon. */
    readonly weapon: number;
    /** The weapons the server gave the player, sorted by hash, with their tint and the components it added; a new array on each read. Weapons picked up in GTA are not listed. */
    readonly weapons: IWeapon[];
}

export class PointBlip {
    /** Creates a point blip only for this client, in dimension 0, with `sprite` 1, `color` 0, `scale` 1 and `shortRange` false: at x, y, z or at a position (non-numeric values count as 0), or on an entity, attached to it (ADD_BLIP_FOR_ENTITY) when GTA has that entity here and else at its position. GTA's blip appears asynchronously (`waitForSpawn()`). */
    constructor(x: number, y: number, z: number);
    constructor(pos: Vector3Like);
    constructor(entity: Entity);
    /** The point blips: the server's ones (as plain objects with fewer members) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<PointBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many point blips PointBlip.all holds. */
    static readonly count: number;
    /** As Blip.get, but null for a blip of another kind. */
    static get(id: number): PointBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as PointBlip.get. */
    static getByID(id: number): PointBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's point blip with that id, as a plain object; null for none and for a blip of another kind. */
    static getByRemoteID(id: number): { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** As Blip.getByScriptID, for point blips only: null for 0, for none and for a blip of another kind. */
    static getByScriptID(scriptID: number): PointBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Opacity 0..255 (clamped, truncated), 255 by default; sent as SET_BLIP_ALPHA. */
    alpha: number;
    /** Sent as SET_BLIP_AS_MISSION_CREATOR_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    asMissionCreator: boolean;
    /** A destination or entity blip. Switching to destination, radius or area recreates it with a new `scriptID` at the current position. Defaults to a 100 m radius or a 100 × 100 m area. Unsupported types throw `RangeError`. */
    blipType: number;
    /** Sent as SET_BLIP_BRIGHT once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    bright: boolean;
    /** GTA's blip category (SET_BLIP_CATEGORY), truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. */
    category: number;
    /** Colour index (BlipColor), 0 by default; clamped to 0..255 and truncated (SET_BLIP_COLOUR). */
    color: number;
    /** Sent as SHOW_CREW_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    crewIndicatorVisible: boolean;
    /** Removes the key from the blip's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Call `destroy()` only while `valid` is true. Repeating the call throws "Invalid base object". Only `id` and `valid` remain readable. Removal fires `baseObjectRemove`. Only the server removes its own objects. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it shows in: the local player's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated, and checked again with each update of the local player. */
    dimension: number;
    /** GTA's display mode (SET_BLIP_DISPLAY), 2 by default, an integer of at least 0; 0 is sent instead while the blip is hidden (visible false or another dimension). */
    display: number;
    /** Fades the blip to opacity 0..255 (clamped) over duration ms, at least 0 (SET_BLIP_FADE); does nothing before GTA has the blip or after destroy(). */
    fade(opacity: number, duration: number): void;
    /** Sent as SET_BLIP_FLASHES once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    flashes: boolean;
    /** Sent as SET_BLIP_FLASHES_ALTERNATE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    flashesAlternate: boolean;
    /** Flash interval in ms (SET_BLIP_FLASH_INTERVAL), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. */
    flashInterval: number;
    /** How long the blip flashes, in ms (SET_BLIP_FLASH_TIMER), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. */
    flashTimer: number;
    /** Sent as SHOW_FRIEND_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key, undefined for none: the blip's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K, unknown>;
    /** The keys of the blip's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Always undefined: a local blip has no synced metadata. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K, unknown>;
    /** Always []: a local blip has no synced metadata. */
    getSyncedMetaKeys(): string[];
    /** A GTA text label to name the blip with (SET_BLIP_NAME_FROM_TEXT_FILE), empty by default; while set it wins over name, and assigning name clears it. */
    gxtName: string;
    /** Whether the blip's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always false: a local blip has no synced metadata. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees (SET_BLIP_ROTATION_WITH_FLOAT); sent again when a blipType change makes the blip anew. 0 until assigned. */
    heading: number;
    /** Sent as SHOW_HEADING_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    headingIndicatorVisible: boolean;
    /** Sent as SET_BLIP_HIGH_DETAIL once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    highDetail: boolean;
    /** Negative (-1, -2 ...), unique among this client's local blips. */
    readonly id: number;
    /** True for a point blip made on an entity GTA has here, until a blipType change; false otherwise. */
    readonly isAttached: boolean;
    /** Enables GTA’s friendly blip colour. Defaults to false. Turning it off restores the assigned colour. */
    isFriendly: boolean;
    /** Always true: a blip made on this client is for no one player, in whatever dimension. */
    readonly isGlobal: boolean;
    /** Sent as SET_BLIP_HIDDEN_ON_LEGEND once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    isHiddenOnLegend: boolean;
    /** Sent as SET_BLIP_AS_MINIMAL_ON_EDGE, the native shrinked uses too, so the last assignment of either wins (shrinked when a blipType change makes the blip anew); false until assigned. */
    isMinimalOnEdge: boolean;
    /** True for a blip of the server, false for one this client made. */
    readonly isRemote: boolean;
    /** Sent as SET_BLIP_SHORT_HEIGHT_THRESHOLD once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    isShortHeightThreshold: boolean;
    /** True while GTA has the blip, it is visible and its dimension matches the local player's. */
    readonly isStreamedIn: boolean;
    /** The name in the map legend, empty by default; assigning clears gxtName and names the blip with BEGIN_TEXT_COMMAND_SET_BLIP_NAME. */
    name: string;
    /** Number shown on the blip (SHOW_NUMBER_ON_BLIP), truncated; a negative one hides it (HIDE_NUMBER_ON_BLIP). -1 until assigned. */
    number: number;
    /** Sent as SHOW_OUTLINE_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    outlineIndicatorVisible: boolean;
    /** Its position, a copy; assigning moves it (SET_BLIP_COORDS), a missing or non-numeric component becoming 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. */
    priority: number;
    /** Assigning true pulses the blip once (PULSE_BLIP); false sends nothing, and the value read is only what was assigned. */
    pulse: boolean;
    /** Always 1: the runtime keeps no reference count of its objects. */
    readonly refCount: 1;
    /** The server's id of a blip of the server; 0 for one this client made. */
    readonly remoteId: number;
    /** The server's id of a blip of the server; 0 for one this client made. */
    readonly remoteID: number;
    /** Whether GTA draws a GPS route to the blip (SET_BLIP_ROUTE), false by default. */
    route: boolean;
    /** Colour index of the GPS route (SET_BLIP_ROUTE_COLOUR), clamped to 0..255 and truncated; 0 by default. */
    routeColor: number;
    /** The drawn size's x (size.x), 1 by default; assigning sets size to it on both axes (SET_BLIP_SCALE), at least 0. */
    scale: number;
    /** GTA's handle of the blip: 0 until GTA has made it and after destroy(); a blipType change makes the blip again with a new handle. */
    readonly scriptID: number;
    /** Secondary colour (SET_BLIP_SECONDARY_COLOUR): an {r, g, b} object, each clamped to 0..255, or a number 0xRRGGBBAA; read back as assigned, {r: 0, g: 0, b: 0, a: 255} by default. */
    secondaryColor: number | { r?: number; g?: number; b?: number; a?: number };
    /** Stores the value under the key in the blip's own metadata on this client and fires metaChange (blip, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta, unknown>): void;
    /** Shown on the minimap only nearby (SET_BLIP_AS_SHORT_RANGE), false by default. */
    shortRange: boolean;
    /** Draws the blip's sight cone (SET_BLIP_SHOW_CONE, hue 0); sent again when a blipType change makes the blip anew, false until assigned. */
    showCone: boolean;
    /** Sent as SET_BLIP_AS_MINIMAL_ON_EDGE, the native isMinimalOnEdge uses too, so the last assignment of either wins (shrinked when a blipType change makes the blip anew); false until assigned. */
    shrinked: boolean;
    /** The drawn scale per axis (SET_BLIP_SCALE_2D), {1, 1} by default, each at least 0; size.x is scale. */
    get size(): Vector2;
    set size(value: Vector2Like);
    /** Icon (BlipSprite), 1 by default; truncated, at least 0 (SET_BLIP_SPRITE). */
    sprite: number;
    /** Sent as SHOW_TICK_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4). */
    readonly type: 4;
    /** Sent as SET_BLIP_USE_HEIGHT_INDICATOR_ON_EDGE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    useHeightIndicatorOnEdge: boolean;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
    /** Shows or hides the blip (display 0 while hidden), true by default. */
    visible: boolean;
    /** Resolves once GTA has made the blip (after a blipType change, the new one); rejects with the error when making it failed. */
    waitForSpawn(): Promise<void>;
}

export class Profiler {
    /** Creates a stopwatch: `timeStart(name)` marks a moment and `timeEnd(name)` returns the milliseconds since it (0 for an unknown name). Frame statistics are static: `Profiler.fps`, `Profiler.tickMs`, `Profiler.stats`. */
    constructor();
    /** How many events this client's scripts have sent to the server since the script runtime started, as of the last snapshot (up to 20 a second); 0 before the first one. */
    static readonly clientEvents: number;
    /** How many server events have reached this client's scripts since the script runtime started, as of the last snapshot; 0 before the first one. */
    static readonly dispatchedEvents: number;
    /** GTA's frame rate, counted over about a second (at most 1000), as of the last snapshot; 0 before the first one. */
    static readonly fps: number;
    /** Resolves with the bytes the script engine holds. QuickJS counts only its whole runtime, which every resource shares, so size is all of them and externalBytes is 0. */
    static getMemoryProfile(): Promise<{ size: number; externalBytes: number }>;
    /** The heap statistics of this client’s script engine, a new object on each read. QuickJS keeps one heap with no separate committed size, so totalHeapSize and mallocedMemory are the bytes in use; peakMallocedMemory is the largest this client read; all 0 outside the game’s engine. */
    static readonly heapStats: { readonly heapSizeLimit: number; readonly totalHeapSize: number; readonly usedHeapSize: number; readonly mallocedMemory: number; readonly peakMallocedMemory: number };
    /** How many native calls the scripts have made since the script runtime started, as of the last snapshot; 0 before the first one. */
    static readonly nativeCalls: number;
    /** How many CPU profiles run. */
    static readonly profilesRunning: number;
    /** Microseconds between CPU profile samples, 100 by default; setting it throws while a profile runs. The engine can only sample where QuickJS checks for interrupts (about every 10000 bytecode steps), so samples come at least this far apart, not exactly this far. */
    static samplingInterval: number;
    /** Starts a CPU profile of every resource’s scripts (they share one engine). Throws when a profile of that name runs, when 100 run, or outside the game’s engine. Only script time is sampled; time spent outside the scripts shows as (program). */
    static startProfiling(profileName?: string): void;
    /** The last snapshot's figures in one object (fps, tickMs, nativeCalls, dispatchedEvents, clientEvents, webviews); the runtime's own object, updated in place, {} before the first snapshot. */
    static readonly stats: { fps?: number; tickMs?: number; nativeCalls?: number; dispatchedEvents?: number; clientEvents?: number; webviews?: number };
    /** Stops the CPU profile started under that name and returns it; throws when no profile of that name runs. */
    static stopProfiling(profileName?: string): CpuProfile;
    /** The average game frame in milliseconds, 1000 / fps over about a second, from the last snapshot; 0 before the first one. Profiler.stats.tickMs is the time between the client's snapshots. */
    static readonly tickMs: number;
    /** How many WebViews of scripts the client holds, shown or not, as of the last snapshot; 0 before the first one. */
    static readonly webviews: number;
    /** Milliseconds since timeStart(name) on this Profiler, 0 when it never started. The mark stays, so later calls measure from the same start. */
    timeEnd(name: string): number;
    /** Marks the start time of name on this Profiler (performance.now()), replacing an earlier mark. */
    timeStart(name: string): void;
}

export class Quaternion {
    /** Creates a quaternion from four numbers, an array, an object with x, y, z, w, or one number for all four; a missing or non-numeric component is 0. `new Quaternion()` is 0, 0, 0, 0, not the identity rotation. */
    constructor(x: number, y: number, z?: number, w?: number);
    constructor(value?: number);
    constructor(xyzw: number[]);
    constructor(q: { x: number; y: number; z: number; w: number });
    /** Reads `[x, y, z, w]` in order. Missing components become 0. */
    static fromArray(values: number[]): Quaternion;
    /** `Quaternion(1, 1, 1, 1)`. The identity rotation is `Quaternion(0, 0, 0, 1)`. */
    static readonly one: Quaternion;
    /** `Quaternion(0, 0, 0, 0)`. */
    static readonly zero: Quaternion;
    /** [x, y, z, w]. */
    toArray(): [number, number, number, number];
    /** A new Quaternion with each component rounded to precision decimals (4 by default); a precision outside 0..100 throws a RangeError. */
    toFixed(precision?: number): Quaternion;
    /** Text of the form "Quaternion{ x: 0, y: 0, z: 0, w: 1 }". */
    toString(): string;
    /** The w component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    w: number;
    /** The x component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    x: number;
    /** The y component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    y: number;
    /** The z component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    z: number;
}

export class RGBA {
    /** Creates a colour from numbers, an array [r, g, b, a] or an object with r, g, b, a. Each channel is rounded and clamped to 0–255; a missing or non-finite channel is 0, and alpha 255. */
    constructor(r?: number, g?: number, b?: number, a?: number);
    constructor(rgba: number[]);
    constructor(color: { r: number; g: number; b: number; a?: number });
    /** RGBA(0, 0, 0, 255). A new instance on every read; assigning the constant itself throws in strict code. */
    static readonly black: RGBA;
    /** RGBA(0, 0, 255, 255). A new instance on every read; assigning the constant itself throws in strict code. */
    static readonly blue: RGBA;
    /** RGBA(0, 0, 0, 0), fully transparent. A new instance on every read; assigning the constant itself throws in strict code. */
    static readonly clear: RGBA;
    /** Unpacks the red, green, blue and alpha bytes of a 32-bit 0xRRGGBBAA colour. */
    static fromInt(value: number): RGBA;
    /** RGBA(0, 255, 0, 255). A new instance on every read; assigning the constant itself throws in strict code. */
    static readonly green: RGBA;
    /** RGBA(255, 0, 0, 255). A new instance on every read; assigning the constant itself throws in strict code. */
    static readonly red: RGBA;
    /** RGBA(255, 255, 255, 255). A new instance on every read; assigning the constant itself throws in strict code. */
    static readonly white: RGBA;
    /** Alpha, 0..255 (255 when the constructor got none); the constructor rounds and clamps it, assigning does not. */
    a: number;
    /** Blue, 0..255; the constructor rounds and clamps it (a non-number is 0), assigning does not. */
    b: number;
    /** Green, 0..255; the constructor rounds and clamps it (a non-number is 0), assigning does not. */
    g: number;
    /** Red, 0..255; the constructor rounds and clamps it (a non-number is 0), assigning does not. */
    r: number;
    /** A new RGBA whose r, g, b, a fields hold this colour's a, r, g, b. */
    toARGB(): RGBA;
    /** [r, g, b, a]. */
    toArray(): [number, number, number, number];
    /** A new RGBA with r and b swapped. */
    toBGRA(): RGBA;
    /** The colour packed as a signed 32-bit integer 0xRRGGBBAA, with red in the high byte and alpha in the low byte. */
    toInt(): number;
    /** Text of the form "RGBA{ r: 255, g: 0, b: 0, a: 255 }". */
    toString(): string;
}

export class RadiusBlip {
    /** Creates a radius blip, a circle of `radius` metres around x, y, z, only for this client, in dimension 0; non-numeric values and a negative radius count as 0. GTA's blip appears asynchronously (`waitForSpawn()`). */
    constructor(x: number, y: number, z: number, radius: number);
    /** The radius blips: the server's ones (as plain objects with fewer members) first, then every resource's local ones. A new array on each read. */
    static readonly all: Array<RadiusBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many radius blips RadiusBlip.all holds. */
    static readonly count: number;
    /** As Blip.get, but null for a blip of another kind. */
    static get(id: number): RadiusBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as RadiusBlip.get. */
    static getByID(id: number): RadiusBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's radius blip with that id, as a plain object; null for none and for a blip of another kind. */
    static getByRemoteID(id: number): { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** As Blip.getByScriptID, for radius blips only: null for 0, for none and for a blip of another kind. */
    static getByScriptID(scriptID: number): RadiusBlip | { type: 4; id: number; remoteId: number; remoteID: number; isRemote: true; scriptID: number; valid: boolean; isStreamedIn: boolean; pos: Vector3Like; dimension: number; sprite: number; color: number; scale: number; alpha: number; display: number; visible: boolean; bright: boolean; number: number; heading: number; isFriendly: boolean; size: Vector2Like; isAttached: boolean; name: string; shortRange: boolean; route: boolean; radius: number; width: number; height: number; isRadius: boolean; isArea: boolean; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Opacity 0..255 (clamped, truncated), 255 by default; sent as SET_BLIP_ALPHA. */
    alpha: number;
    /** Sent as SET_BLIP_AS_MISSION_CREATOR_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    asMissionCreator: boolean;
    /** Radius (7) for a radius blip, as BlipType. Assigning Destination (4) or Area (11) makes it that kind where it is: GTA cannot change a blip's kind, so the blip is made again (a new scriptID) and given what was set on it, and the class follows; an area gets 100 x 100 m, and any other type throws a RangeError. */
    blipType: number;
    /** Sent as SET_BLIP_BRIGHT once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    bright: boolean;
    /** GTA's blip category (SET_BLIP_CATEGORY), truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. */
    category: number;
    /** Colour index (BlipColor), 0 by default; clamped to 0..255 and truncated (SET_BLIP_COLOUR). */
    color: number;
    /** Sent as SHOW_CREW_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    crewIndicatorVisible: boolean;
    /** Removes the key from the blip's own metadata (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Call `destroy()` only while `valid` is true. Repeating the call throws "Invalid base object". Only `id` and `valid` remain readable. Removal fires `baseObjectRemove`. Only the server removes its own objects. Resource stop removes local objects automatically. */
    destroy(): void;
    /** The dimension it shows in: the local player's must see it -- the same one, every one at -2147483648, and 0 also from a negative dimension; 0 by default, truncated, and checked again with each update of the local player. */
    dimension: number;
    /** GTA's display mode (SET_BLIP_DISPLAY), 2 by default, an integer of at least 0; 0 is sent instead while the blip is hidden (visible false or another dimension). */
    display: number;
    /** Fades the blip to opacity 0..255 (clamped) over duration ms, at least 0 (SET_BLIP_FADE); does nothing before GTA has the blip or after destroy(). */
    fade(opacity: number, duration: number): void;
    /** Sent as SET_BLIP_FLASHES once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    flashes: boolean;
    /** Sent as SET_BLIP_FLASHES_ALTERNATE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    flashesAlternate: boolean;
    /** Flash interval in ms (SET_BLIP_FLASH_INTERVAL), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. */
    flashInterval: number;
    /** How long the blip flashes, in ms (SET_BLIP_FLASH_TIMER), an integer of at least 0; sent again when a blipType change makes the blip anew. 0 until assigned. */
    flashTimer: number;
    /** Sent as SHOW_FRIEND_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key, undefined for none: the blip's own metadata on this client. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K, unknown>;
    /** The keys of the blip's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Always undefined: a local blip has no synced metadata. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K, unknown>;
    /** Always []: a local blip has no synced metadata. */
    getSyncedMetaKeys(): string[];
    /** A GTA text label to name the blip with (SET_BLIP_NAME_FROM_TEXT_FILE), empty by default; while set it wins over name, and assigning name clears it. */
    gxtName: string;
    /** Whether the blip's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Always false: a local blip has no synced metadata. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees (SET_BLIP_ROTATION_WITH_FLOAT); sent again when a blipType change makes the blip anew. 0 until assigned. */
    heading: number;
    /** Sent as SHOW_HEADING_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    headingIndicatorVisible: boolean;
    /** Sent as SET_BLIP_HIGH_DETAIL once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    highDetail: boolean;
    /** Negative (-1, -2 ...), unique among this client's local blips. */
    readonly id: number;
    /** Always false: only a point blip can be put on an entity. */
    readonly isAttached: false;
    /** Enables GTA’s friendly blip colour. Defaults to false. Turning it off restores the assigned colour. */
    isFriendly: boolean;
    /** Always true: a blip made on this client is for no one player, in whatever dimension. */
    readonly isGlobal: boolean;
    /** Sent as SET_BLIP_HIDDEN_ON_LEGEND once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    isHiddenOnLegend: boolean;
    /** Sent as SET_BLIP_AS_MINIMAL_ON_EDGE, the native shrinked uses too, so the last assignment of either wins (shrinked when a blipType change makes the blip anew); false until assigned. */
    isMinimalOnEdge: boolean;
    /** True for a blip of the server, false for one this client made. */
    readonly isRemote: boolean;
    /** Sent as SET_BLIP_SHORT_HEIGHT_THRESHOLD once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    isShortHeightThreshold: boolean;
    /** True while GTA has the blip, it is visible and its dimension matches the local player's. */
    readonly isStreamedIn: boolean;
    /** The name in the map legend, empty by default; assigning clears gxtName and names the blip with BEGIN_TEXT_COMMAND_SET_BLIP_NAME. */
    name: string;
    /** Number shown on the blip (SHOW_NUMBER_ON_BLIP), truncated; a negative one hides it (HIDE_NUMBER_ON_BLIP). -1 until assigned. */
    number: number;
    /** Sent as SHOW_OUTLINE_INDICATOR_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    outlineIndicatorVisible: boolean;
    /** Its position, a copy; assigning moves it (SET_BLIP_COORDS), a missing or non-numeric component becoming 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, truncated; sent once GTA has the blip and again when a blipType change makes it anew. 0 until assigned. */
    priority: number;
    /** Assigning true pulses the blip once (PULSE_BLIP); false sends nothing, and the value read is only what was assigned. */
    pulse: boolean;
    /** The radius in metres the blip was made with, at least 0; assigning stores the number without redrawing the blip. */
    radius: number;
    /** Always 1: the runtime keeps no reference count of its objects. */
    readonly refCount: 1;
    /** The server's id of a blip of the server; 0 for one this client made. */
    readonly remoteId: number;
    /** The server's id of a blip of the server; 0 for one this client made. */
    readonly remoteID: number;
    /** Whether GTA draws a GPS route to the blip (SET_BLIP_ROUTE), false by default. */
    route: boolean;
    /** Colour index of the GPS route (SET_BLIP_ROUTE_COLOUR), clamped to 0..255 and truncated; 0 by default. */
    routeColor: number;
    /** The drawn size's x (size.x); assigning sets size to it on both axes (SET_BLIP_SCALE), at least 0. 1, the default, draws the blip at its radius; any other value is the radius it is drawn at, in metres. */
    scale: number;
    /** GTA's handle of the blip: 0 until GTA has made it and after destroy(); a blipType change makes the blip again with a new handle. */
    readonly scriptID: number;
    /** Secondary colour (SET_BLIP_SECONDARY_COLOUR): an {r, g, b} object, each clamped to 0..255, or a number 0xRRGGBBAA; read back as assigned, {r: 0, g: 0, b: 0, a: 255} by default. */
    secondaryColor: number | { r?: number; g?: number; b?: number; a?: number };
    /** Stores the value under the key in the blip's own metadata on this client and fires metaChange (blip, key, value, old value); an object sets each of its entries. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta, unknown>): void;
    /** Shown on the minimap only nearby (SET_BLIP_AS_SHORT_RANGE), false by default. */
    shortRange: boolean;
    /** Draws the blip's sight cone (SET_BLIP_SHOW_CONE, hue 0); sent again when a blipType change makes the blip anew, false until assigned. */
    showCone: boolean;
    /** Sent as SET_BLIP_AS_MINIMAL_ON_EDGE, the native isMinimalOnEdge uses too, so the last assignment of either wins (shrinked when a blipType change makes the blip anew); false until assigned. */
    shrinked: boolean;
    /** The drawn scale per axis (SET_BLIP_SCALE_2D), {1, 1} by default, each at least 0; size.x is scale. */
    get size(): Vector2;
    set size(value: Vector2Like);
    /** Icon (BlipSprite), 1 by default; truncated, at least 0 (SET_BLIP_SPRITE). */
    sprite: number;
    /** Sent as SHOW_TICK_ON_BLIP once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4). */
    readonly type: 4;
    /** Sent as SET_BLIP_USE_HEIGHT_INDICATOR_ON_EDGE once GTA has the blip, and again when a blipType change makes it anew; false until assigned. */
    useHeightIndicatorOnEdge: boolean;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
    /** Shows or hides the blip (display 0 while hidden), true by default. */
    visible: boolean;
    /** Resolves once GTA has made the blip (after a blipType change, the new one); rejects with the error when making it failed. */
    waitForSpawn(): Promise<void>;
}

export const Rendering: {
    /** Draws a sphere of the centre, radius and colour (alpha 255 by default) for this frame only: GTA's DRAW_MARKER_SPHERE, hidden behind walls, segments ignored. After Rendering.setDepthtesting(false) it is a wireframe of segments rings (3 to 64, 16 by default) drawn over everything. A centre that is not an object throws a TypeError. Call it every frame, e.g. from everyTick. */
    drawSphere(center: Vector3Like, radius: number, color?: { r: number; g: number; b: number; a?: number }, segments?: number): void;
    /** Whether drawSphere is hidden behind walls (true, the default) or drawn over everything as a wireframe (false). */
    setDepthtesting(enabled: boolean): void;
};

export class Resource {
    /** Cannot be constructed: `new` throws a `TypeError`. Resources come from `Resource.current`, `Resource.all` and `Resource.getByName(name)` (`Resource.get(name)`). */
    private constructor();
    /** Every client resource the server's manifest names, running or not; one that left the manifest is no longer in it (its object reads valid false). */
    static readonly all: Resource[];
    /** The resource whose code is running (its catalog object, the same on each read); null outside a resource's code. */
    static readonly current: Resource | null;
    /** The same as getByName. */
    static get(name: string): Resource | null;
    /** The client resource of that name the server's manifest names, started or not; null for none, also for one that left the manifest. */
    static getByName(name: string): Resource | null;
    /** The local path of a file of a known client resource in the client's resource cache, with forward slashes (the folder, ending in "/", without relativePath); "" for an unknown resource. Only builds the text. */
    static getPath(name: string, relativePath?: string): string;
    /** The same as varion.assetUrl: the URL of a resource's asset file on the server's HTTP address. */
    static resolveAsset(name: string, path: string): string;
    /** The resource's config table from its manifest, with the keys of its settings table also at the top level. The runtime's own object, not a copy (varion.getResourceConfig gives a deep copy). */
    readonly config: Record<string, any>;
    /** Names of the known resources that list this one among their dependencies. */
    readonly dependants: string[];
    /** Names of the resources this one depends on, from its manifest. */
    readonly dependencies: string[];
    /** What the resource's client-main exports with `export` (its live bindings, `default` too) and what its code put in varion.exports; other resources call those functions through it. In the game's engine a client-main that exports something runs as an ES module, strict code; the other engines run it as one script and keep only varion.exports. Emptied when the resource stops; a restart fills the same object again. */
    readonly exports: Record<string, any>;
    /** True from the resource's start until its stop. */
    readonly isStarted: boolean;
    /** Its client main script as the manifest names it, a path inside the resource. */
    readonly main: string;
    /** The resource's name. */
    readonly name: string;
    /** The optional-permissions list of its config (optionalPermissions is read too); [] when there is none. */
    readonly optionalPermissions: string[];
    /** The required-permissions list of its config (requiredPermissions is read too); [] when there is none. */
    readonly requiredPermissions: string[];
    /** Its client script type from the manifest, "js" by default. */
    readonly type: string;
    /** True while the server's manifest names the resource; false once a configuration from the server leaves it out (true again if the resource comes back). A stopped resource stays valid. */
    readonly valid: boolean;
}

export class RmlDocument {
    /** Opens an RML file of the calling resource and shows it over the game, under the WebViews: "/ui/index.rml" from the resource's root, "ui/index.rml" from client-main's folder. Works in the game only. Closed when the resource stops. */
    constructor(url: string);
    static readonly all: RmlDocument[];
    static getByID(id: number): RmlDocument | null;
    /** Always null: a document is this client's own and has no id on the server. */
    static getByRemoteID(id: number): null;
    /** Absolute X coordinate in pixels. */
    readonly absoluteLeft: number;
    /** Absolute position in pixels. */
    readonly absoluteOffset: Vector2;
    /** Absolute Y coordinate in pixels. */
    readonly absoluteTop: number;
    addClass(name: string): boolean;
    addPseudoClass(name: string): boolean;
    appendChild(child: RmlElement): void;
    readonly attributes: Record<string, string>;
    readonly baseline: number;
    blur(): void;
    /** The document itself: in RmlUi a document is its body element. */
    readonly body: RmlDocument;
    readonly childCount: number;
    readonly childNodes: readonly RmlElement[];
    readonly classList: readonly string[];
    click(): void;
    /** Inner height in pixels. */
    readonly clientHeight: number;
    /** Inner edge offset along X in pixels. */
    readonly clientLeft: number;
    /** Inner edge offset along Y in pixels. */
    readonly clientTop: number;
    /** Inner width in pixels. */
    readonly clientWidth: number;
    closest(selectors: string): RmlElement | null;
    /** Width and height of the containing block in pixels. */
    readonly containingBlock: Vector2;
    createElement(tag: string): RmlElement;
    createTextNode(text: string): RmlElement;
    /** Removes the element from its document. For a document: closes it. */
    destroy(): void;
    readonly firstChild: RmlElement | null;
    focus(): boolean;
    readonly focusedElement: RmlElement | null;
    getAttribute(name: string): string;
    getAttributes(): Record<string, string>;
    getClassList(): readonly string[];
    getElementById(id: string): RmlElement | null;
    /** Finds an element by its RML `id`. Returns `null` if there is no match. */
    getElementByID(id: string): RmlElement | null;
    getElementsByClassName(name: string): readonly RmlElement[];
    getElementsByTagName(tag: string): readonly RmlElement[];
    /** Returns a copy of the original handlers for one event. Pass null or omit the name to group handlers by event. */
    getEventListeners(eventName: string): RmlEventHandler[];
    getEventListeners(eventName?: null): Record<string, RmlEventHandler[]>;
    getEventListeners(eventName: string | null | undefined): RmlEventHandler[] | Record<string, RmlEventHandler[]>;
    getLocalProperty(name: string): string;
    getProperty(name: string): string;
    getPropertyAbsoluteValue(name: string): number;
    getPseudoClassList(): readonly string[];
    hasAttribute(name: string): boolean;
    readonly hasChildren: boolean;
    hasClass(name: string): boolean;
    hasLocalProperty(name: string): boolean;
    hasProperty(name: string): boolean;
    hasPseudoClass(name: string): boolean;
    hide(): void;
    /** Its number among the elements of this client. */
    readonly id: number;
    /** The RML inside the element; assigning replaces its content. */
    innerRML: string;
    insertBefore(child: RmlElement, adjacent: RmlElement): void;
    readonly isModal: boolean;
    readonly isOwned: boolean;
    isPointWithinElement(point: Vector2Like): boolean;
    readonly isVisible: boolean;
    readonly lastChild: RmlElement | null;
    readonly nextSibling: RmlElement | null;
    /** Unsubscribes the same function passed to `on` or `once`. */
    off(eventName: string, handler: RmlEventHandler): void;
    /** Outer height including borders, in pixels. */
    readonly offsetHeight: number;
    /** Offset along X relative to the reference element, in pixels. */
    readonly offsetLeft: number;
    /** Offset along Y relative to the reference element, in pixels. */
    readonly offsetTop: number;
    /** Outer width including borders, in pixels. */
    readonly offsetWidth: number;
    /** Subscribes to an RmlUi event such as `click`. The handler receives the element and event parameters. Call `destroy()` on the returned handle to unsubscribe. */
    on(eventName: string, handler: RmlEventHandler): VarionEventHandle;
    /** Subscribes until the first matching event. Cancel earlier with `handle.destroy()`. */
    once(eventName: string, handler: RmlEventHandler): VarionEventHandle;
    readonly ownerDocument: RmlDocument | null;
    /** The element it is in; null for a document. */
    readonly parent: RmlElement | null;
    readonly previousSibling: RmlElement | null;
    readonly pseudoClassList: readonly string[];
    querySelector(selector: string): RmlElement | null;
    querySelectorAll(selector: string): readonly RmlElement[];
    /** Position relative to the reference element, in pixels. */
    readonly relativeOffset: Vector2;
    removeAttribute(name: string): boolean;
    removeChild(child: RmlElement): void;
    removeClass(name: string): boolean;
    removeProperty(name: string): boolean;
    removePseudoClass(name: string): boolean;
    replaceChild(newElement: RmlElement, oldElement: RmlElement): void;
    /** The id attribute; assigning changes it. */
    rmlId: string;
    /** Full content height including the scrollable area, in pixels. */
    readonly scrollHeight: number;
    scrollIntoView(alignToTop?: boolean): void;
    /** Current horizontal scroll offset in pixels. */
    scrollLeft: number;
    /** Current vertical scroll offset in pixels. */
    scrollTop: number;
    /** Full content width including the scrollable area, in pixels. */
    readonly scrollWidth: number;
    setAttribute(name: string, value: string): void;
    setOffset(element: RmlElement, offset: Vector2Like, fixed?: boolean): void;
    setProperty(name: string, value: string): boolean;
    /** Shows the document. A modal one keeps the mouse and keyboard from the other documents; focused false leaves the focus where it was. */
    show(isModal?: boolean, focused?: boolean): void;
    readonly sourceUrl: string;
    /** RmlUi properties of the element: style.color = "red", style["font-size"], delete style.color. Assigning an object sets each of its properties. */
    style: Record<string, string>;
    readonly tagName: string;
    /** The document's <title>; assigning changes it. */
    title: string;
    readonly type: 17;
    /** Lays the document out now, so that sizes read right after a change are current. */
    update(): void;
    /** False after destroy(), after its document was destroyed and once RmlUi removed the element. */
    readonly valid: boolean;
    readonly zIndex: number;
}

export class RmlElement {
    /** Elements come from a document: createElement, getElementByID, querySelector. */
    private constructor();
    /** BaseObject.getByID as it is: the object of that BaseObjectType with that id, not a RmlElement by its id; null for none. */
    static getByID(type: number, id: number): BaseObjectByID;
    /** BaseObject.getByRemoteID as it is: the server's object of that BaseObjectType with that id, not a RmlElement; null for none. */
    static getByRemoteID(type: number, remoteId: number): BaseObjectByRemoteID;
    /** Absolute X coordinate in pixels. */
    readonly absoluteLeft: number;
    /** Absolute position in pixels. */
    readonly absoluteOffset: Vector2;
    /** Absolute Y coordinate in pixels. */
    readonly absoluteTop: number;
    addClass(name: string): boolean;
    addPseudoClass(name: string): boolean;
    appendChild(child: RmlElement): void;
    readonly attributes: Record<string, string>;
    readonly baseline: number;
    blur(): void;
    readonly childCount: number;
    readonly childNodes: readonly RmlElement[];
    readonly classList: readonly string[];
    click(): void;
    /** Inner height in pixels. */
    readonly clientHeight: number;
    /** Inner edge offset along X in pixels. */
    readonly clientLeft: number;
    /** Inner edge offset along Y in pixels. */
    readonly clientTop: number;
    /** Inner width in pixels. */
    readonly clientWidth: number;
    closest(selectors: string): RmlElement | null;
    /** Width and height of the containing block in pixels. */
    readonly containingBlock: Vector2;
    /** Removes the element from its document. For a document: closes it. */
    destroy(): void;
    readonly firstChild: RmlElement | null;
    focus(): boolean;
    readonly focusedElement: RmlElement | null;
    getAttribute(name: string): string;
    getAttributes(): Record<string, string>;
    getClassList(): readonly string[];
    getElementById(id: string): RmlElement | null;
    /** Finds an element by its RML `id`. Returns `null` if there is no match. */
    getElementByID(id: string): RmlElement | null;
    getElementsByClassName(name: string): readonly RmlElement[];
    getElementsByTagName(tag: string): readonly RmlElement[];
    /** Returns a copy of the original handlers for one event. Pass null or omit the name to group handlers by event. */
    getEventListeners(eventName: string): RmlEventHandler[];
    getEventListeners(eventName?: null): Record<string, RmlEventHandler[]>;
    getEventListeners(eventName: string | null | undefined): RmlEventHandler[] | Record<string, RmlEventHandler[]>;
    getLocalProperty(name: string): string;
    getProperty(name: string): string;
    getPropertyAbsoluteValue(name: string): number;
    getPseudoClassList(): readonly string[];
    hasAttribute(name: string): boolean;
    readonly hasChildren: boolean;
    hasClass(name: string): boolean;
    hasLocalProperty(name: string): boolean;
    hasProperty(name: string): boolean;
    hasPseudoClass(name: string): boolean;
    /** Its number among the elements of this client. */
    readonly id: number;
    /** The RML inside the element; assigning replaces its content. */
    innerRML: string;
    insertBefore(child: RmlElement, adjacent: RmlElement): void;
    readonly isOwned: boolean;
    isPointWithinElement(point: Vector2Like): boolean;
    readonly isVisible: boolean;
    readonly lastChild: RmlElement | null;
    readonly nextSibling: RmlElement | null;
    /** Unsubscribes the same function passed to `on` or `once`. */
    off(eventName: string, handler: RmlEventHandler): void;
    /** Outer height including borders, in pixels. */
    readonly offsetHeight: number;
    /** Offset along X relative to the reference element, in pixels. */
    readonly offsetLeft: number;
    /** Offset along Y relative to the reference element, in pixels. */
    readonly offsetTop: number;
    /** Outer width including borders, in pixels. */
    readonly offsetWidth: number;
    /** Subscribes to an RmlUi event such as `click`. The handler receives the element and event parameters. Call `destroy()` on the returned handle to unsubscribe. */
    on(eventName: string, handler: RmlEventHandler): VarionEventHandle;
    /** Subscribes until the first matching event. Cancel earlier with `handle.destroy()`. */
    once(eventName: string, handler: RmlEventHandler): VarionEventHandle;
    readonly ownerDocument: RmlDocument | null;
    /** The element it is in; null for a document. */
    readonly parent: RmlElement | null;
    readonly previousSibling: RmlElement | null;
    readonly pseudoClassList: readonly string[];
    querySelector(selector: string): RmlElement | null;
    querySelectorAll(selector: string): readonly RmlElement[];
    /** Position relative to the reference element, in pixels. */
    readonly relativeOffset: Vector2;
    removeAttribute(name: string): boolean;
    removeChild(child: RmlElement): void;
    removeClass(name: string): boolean;
    removeProperty(name: string): boolean;
    removePseudoClass(name: string): boolean;
    replaceChild(newElement: RmlElement, oldElement: RmlElement): void;
    /** The id attribute; assigning changes it. */
    rmlId: string;
    /** Full content height including the scrollable area, in pixels. */
    readonly scrollHeight: number;
    scrollIntoView(alignToTop?: boolean): void;
    /** Current horizontal scroll offset in pixels. */
    scrollLeft: number;
    /** Current vertical scroll offset in pixels. */
    scrollTop: number;
    /** Full content width including the scrollable area, in pixels. */
    readonly scrollWidth: number;
    setAttribute(name: string, value: string): void;
    setOffset(element: RmlElement, offset: Vector2Like, fixed?: boolean): void;
    setProperty(name: string, value: string): boolean;
    /** RmlUi properties of the element: style.color = "red", style["font-size"], delete style.color. Assigning an object sets each of its properties. */
    style: Record<string, string>;
    readonly tagName: string;
    readonly type: 16 | 17;
    /** False after destroy(), after its document was destroyed and once RmlUi removed the element. */
    readonly valid: boolean;
    readonly zIndex: number;
}

export const Seat: {
    readonly "1": "Driver";
    readonly Driver: 1;
};

export const StatName: {
    readonly Flying: "flying_ability";
    readonly LungCapacity: "lung_capacity";
    readonly Shooting: "shooting_ability";
    readonly Stamina: "stamina";
    readonly Stealth: "stealth_ability";
    readonly Strength: "strength";
    readonly Wheelie: "wheelie_ability";
};

export const TextAlign: {
    readonly Center: 0;
    readonly Left: 1;
    readonly Right: 2;
    readonly Rigth: 2;
};

export class TextLabel {
    /** Creates a client-only label facing the camera. Use a GameFont name or the short form with a font ID. Defaults to centred white text at the origin in dimension 0. Dimension −2147483648 shows it everywhere. `rot` works once `faceCamera` is false. */
    constructor(text: string, fontName: string, fontSize?: number, scale?: number, pos?: Vector3Like, rot?: Vector3Like, color?: { r: number; g: number; b: number; a?: number }, outlineWidth?: number, outlineColor?: { r: number; g: number; b: number; a?: number }, useStreaming?: boolean, streamingDistance?: number);
    constructor(text: string, fontId?: number, pos?: Vector3Like, scale?: number, color?: { r: number; g: number; b: number; a?: number }, outline?: boolean, dimension?: number);
    /** The server's text labels this client has, as read-only plain objects, then the local labels of every resource. A new array on each read. */
    static readonly all: Array<TextLabel | { type: 23; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; text: string; pos: Vector3Like; rot: Vector3Like; scale: number; font: string; fontSize: number; align: number; color: { r: number; g: number; b: number; a: number }; outlineWidth: number; outlineColor: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; isGlobal: boolean; target: Player | null; streamingDistance: number; isStreamedIn: boolean; dimension: number; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] }>;
    /** How many labels TextLabel.all holds. */
    static readonly count: number;
    /** A local label by its id (negative), else the server's by its id; null for none. */
    static get(id: number): TextLabel | { type: 23; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; text: string; pos: Vector3Like; rot: Vector3Like; scale: number; font: string; fontSize: number; align: number; color: { r: number; g: number; b: number; a: number }; outlineWidth: number; outlineColor: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; isGlobal: boolean; target: Player | null; streamingDistance: number; isStreamedIn: boolean; dimension: number; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The same as TextLabel.get. */
    static getByID(id: number): TextLabel | { type: 23; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; text: string; pos: Vector3Like; rot: Vector3Like; scale: number; font: string; fontSize: number; align: number; color: { r: number; g: number; b: number; a: number }; outlineWidth: number; outlineColor: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; isGlobal: boolean; target: Player | null; streamingDistance: number; isStreamedIn: boolean; dimension: number; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** The server's label with that id; null for none (local labels are not searched). */
    static getByRemoteID(id: number): { type: 23; id: number; remoteId: number; remoteID: number; isRemote: true; valid: boolean; text: string; pos: Vector3Like; rot: Vector3Like; scale: number; font: string; fontSize: number; align: number; color: { r: number; g: number; b: number; a: number }; outlineWidth: number; outlineColor: { r: number; g: number; b: number; a: number }; visible: boolean; faceCamera: boolean; isGlobal: boolean; target: Player | null; streamingDistance: number; isStreamedIn: boolean; dimension: number; getSyncedMeta(key: string): unknown; hasSyncedMeta(key: string): boolean; getSyncedMetaKeys(): string[] } | null;
    /** Alignment as TextLabelAlignment: Left 0, Right 1, Center 2 (default), Justify 3 (drawn as Left); clamped to 0..3 and truncated. A label drawn at its own rotation (`faceCamera` false) does not use it. */
    align: number;
    /** Text colour, each component clamped to 0..255; on assigning a missing one keeps its value. White by default. */
    get color(): { r: number; g: number; b: number; a: number };
    set color(value: { r?: number; g?: number; b?: number; a?: number });
    /** Call `destroy()` only while `valid` is true. Repeating the call throws "Invalid base object". Only `id` and `valid` remain readable. Removal fires `baseObjectRemove`. Only the server removes its own objects. Resource stop removes local objects automatically. */
    destroy(): void;
    /** Its dimension, 0 by default, truncated. A label shows to the local player whose dimension sees it: the same one, every one at -2147483648, and 0 also from a negative dimension -- for local labels and the server's alike; isStreamedIn says it for a local label. */
    dimension: number;
    /** True by default: screen text facing the camera. False on a label of this client draws it in the world, turned by rot and without its outline; that holds for the 15 nearest such labels, any further one stays screen text. */
    faceCamera: boolean;
    /** The font as given: a name, or a number as text. A name is one of GameFont's, written any way (Chalet London 0, House Script 1, Monospace 2, Chalet Comprime Cologne 4, Pricedown 7; any other name 0); a number is truncated, at least 0. The server's label names its font id the same way ("Chalet London" for 0), an unknown id as text. */
    get font(): string;
    set font(value: string | number);
    /** Font size, at least 1, 18 by default; the drawn size is scale × fontSize × 0.35 / 18, clamped to 0.1..2. */
    fontSize: number;
    /** A negative number of its own for a label this client made; the server's id (a positive number) for one of the server. */
    id: number;
    /** True when the label is for no one player: always for a label made on this client, streamed or not, and for the server's, which makes them for everyone. */
    readonly isGlobal: boolean;
    /** True for a label of the server, false for one this client made. */
    readonly isRemote: boolean;
    /** Whether it should be drawn now: valid, visible, in the local player's dimension (or -2147483648) and, when it streams, within streamingDistance. The server's labels read their visible alone. */
    readonly isStreamedIn: boolean;
    /** Outline colour, each component clamped to 0..255; on assigning a missing one keeps its value. Opaque black by default. */
    get outlineColor(): { r: number; g: number; b: number; a: number };
    set outlineColor(value: { r?: number; g?: number; b?: number; a?: number });
    /** Outline width, a whole number of at least 0; 0 draws no outline. */
    outlineWidth: number;
    /** Where the label is, a copy; on assigning a missing or non-numeric component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** The server's id of a label of the server; 0 for one this client made. */
    readonly remoteId: number;
    /** The server's id of a label of the server; 0 for one this client made. */
    readonly remoteID: number;
    /** Its rotation in the world in radians, {0, 0, 0} by default; used while faceCamera is false. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** Size multiplier, at least 0, 1 by default; the drawn size is scale × fontSize × 0.35 / 18, clamped to 0.1..2. */
    scale: number;
    /** Distance from the local player within which a label made with streaming is drawn (at least 0); 0 for a label without streaming and for the server's labels. */
    readonly streamingDistance: number;
    /** Always null: a text label has no target player, a local one nor the server's (the server shows its labels to every player). */
    readonly target: null;
    /** The text drawn; anything assigned is turned into text, a falsy value into the empty string. */
    text: string;
    /** BaseObjectType.TextLabel (23). */
    readonly type: 23;
    /** True until destroy() or the stop of its resource. */
    readonly valid: boolean;
    /** Whether it is drawn, true by default. */
    visible: boolean;
}

export const TextLabelAlignment: {
    readonly Center: 2;
    readonly Justify: 3;
    readonly Left: 0;
    readonly Right: 1;
};

export const Timers: {
    /** All active timer handles. Call `destroy()` on a handle to cancel its timer. */
    readonly all: VarionTimer[];
    /** Calls the handler on each tick until `handle.destroy()`. */
    everyTick<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, ...args: A): VarionTimer;
    /** Returns the active timer with this ID, or `null`. */
    getByID(id: number): VarionTimer | null;
    /** True if the handle or ID still refers to an active timer. */
    isValid(timer: VarionTimer | number): boolean;
    /** Schedules one call on the next tick. */
    nextTick<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, ...args: A): VarionTimer;
    /** Repeats the call at the specified interval in milliseconds until `handle.destroy()`. */
    setInterval<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, delay: number, ...args: A): VarionTimer;
    /** Calls the handler once after the delay in milliseconds. Use `handle.destroy()` to cancel. */
    setTimeout<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, delay: number, ...args: A): VarionTimer;
};

export const Utils: {
    /** a + b component-wise, as a plain object; a missing or non-numeric component counts as 0. */
    add(a: Vector3Like, b: Vector3Like): Vector3Like;
    /** Throws an Error with message ("Assertion failed" by default) when condition is falsy. */
    assert(condition: unknown, message?: string): asserts condition;
    /** value limited to min..max; a non-number counts as 0, so max must be given. When min is above max the result is max. */
    clamp(value: number, min: number, max: number): number;
    readonly ConsoleCommand: typeof UtilsConsoleCommand;
    /** The cross product a × b as a plain object; a missing or non-numeric component counts as 0. */
    cross(a: Vector3Like, b: Vector3Like): Vector3Like;
    /** Degrees to radians; a non-number counts as 0. */
    degToRad(degrees: number): number;
    /** The distance between two points; a missing or non-numeric component counts as 0. */
    distance(a: Vector3Like, b: Vector3Like): number;
    /** v / scalar as a plain object; (0, 0, 0) when the scalar's magnitude is below 0.000001, 0 included. A scalar that is not a number counts as 1, so v comes back unchanged. */
    divide(v: Vector3Like, scalar: number): Vector3Like;
    /** The dot product of a and b; a missing or non-numeric component counts as 0. */
    dot(a: Vector3Like, b: Vector3Like): number;
    /** Draws the text every frame with drawText2dThisFrame's arguments until destroy() of the returned EveryTick object; align is a varion.TextAlign. */
    drawText2d(text: string, pos?: Vector2Like, font?: number, scale?: number, color?: { r?: number; g?: number; b?: number; a?: number }, outline?: boolean, dropShadow?: boolean, align?: number): { id: number; destroy(): void };
    /** Draws one frame of text at normalized screen coordinates. Call from `everyTick` for persistent text. Defaults to centred white text at (0.5, 0.5), font 0, scale 0.5, outline and shadow. Invalid argument types throw `TypeError`. */
    drawText2dThisFrame(text: string, pos?: Vector2Like, font?: number, scale?: number, color?: { r?: number; g?: number; b?: number; a?: number }, outline?: boolean, dropShadow?: boolean, align?: number): void;
    /** Draws the text every frame with drawText3dThisFrame's arguments until destroy() of the returned EveryTick object; align is a varion.TextAlign. */
    drawText3d(text: string, pos?: Vector3Like, font?: number, scale?: number, color?: { r?: number; g?: number; b?: number; a?: number }, outline?: boolean, dropShadow?: boolean, align?: number): { id: number; destroy(): void };
    /** As drawText2dThisFrame, at a world position ((0, 0, 0) by default, through SET_DRAW_ORIGIN) and for this frame only; align is a varion.TextAlign, and right alignment keeps GTA's default wrap there. An argument of the wrong type throws a TypeError. */
    drawText3dThisFrame(text: string, pos?: Vector3Like, font?: number, scale?: number, color?: { r?: number; g?: number; b?: number; a?: number }, outline?: boolean, dropShadow?: boolean, align?: number): void;
    readonly EveryTick: typeof UtilsEveryTick;
    /** The streamed-in object nearest to options.pos (the local player's position by default) within options.range metres (any distance by default); a tie goes to the lower id, null when there is none. */
    getClosestObject(options?: { pos?: Vector3Like; range?: number }): Object | null;
    /** The streamed-in remote player nearest to options.pos (the local player's position by default) within options.range metres (any distance by default); the local player is not counted, a tie goes to the lower id, null when there is none. */
    getClosestPlayer(options?: { pos?: Vector3Like; range?: number }): Player | null;
    /** The streamed-in vehicle nearest to options.pos (the local player's position by default) within options.range metres (any distance by default), native vehicles included; a tie goes to the lower id, null when there is none. */
    getClosestVehicle(options?: { pos?: Vector3Like; range?: number }): Vehicle | NativeVehicle | null;
    /** The streamed-in virtual entity nearest to options.pos (the local player's position by default) within options.range metres (any distance by default); a tie goes to the lower id, null when there is none. */
    getClosestVirtualEntity(options?: { pos?: Vector3Like; range?: number }): VirtualEntity | null;
    /** The object GTA placed itself (a prop of the map or a piece of one, not an object a server or a script made) nearest to options.pos (the local player's position by default) within options.range metres (any distance by default), as a LocalObject with isWorldObject true: the same one while the object lasts, its pos and rot GTA's, and destroy() only forgets it. null when there is none, and in the browser runtime. */
    getClosestWorldObject(options?: { pos?: Vector3Like; range?: number }): LocalObject | null;
    /** varion.getEntitiesInDimension: the players (the local one once valid), vehicles, objects, peds and virtual entities this client knows in that dimension; native vehicles and NPCs only for the local player's dimension. */
    getEntitiesInDimension(dimension: number): Array<Player | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity>;
    /** varion.getObjectsInDimension: the server's objects this client knows in that dimension. */
    getObjectsInDimension(dimension: number): Object[];
    /** varion.getPedsInDimension: the peds this client knows in that dimension, plus the native NPCs when it is the local player's. */
    getPedsInDimension(dimension: number): Array<Ped | NativePed>;
    /** varion.getPlayersInDimension: the players this client knows in that dimension, the local player included once valid. */
    getPlayersInDimension(dimension: number): Player[];
    /** varion.getVehiclesInDimension: the vehicles this client knows in that dimension, plus the native ones when it is the local player's. */
    getVehiclesInDimension(dimension: number): Array<Vehicle | NativeVehicle>;
    /** Formats a value as text, marking cycles with `[Circular]`. Supports `depth`, `maxArrayLength`, `maxStringLength`, `sorted` and `compact`. Other options are ignored. */
    inspect(value: unknown, options?: IInspectOptions): string;
    readonly Interval: typeof UtilsInterval;
    /** Whether Number(value) is NaN: true for undefined and text that is not a number, false for null and "". */
    isNaN(value: unknown): boolean;
    readonly Keybind: typeof UtilsKeybind;
    /** a + (b - a) * t for numbers, t not clamped; a non-number counts as 0. */
    lerp(a: number, b: number, t: number): number;
    /** Loads the map around pos with GTA's load scene (radius in metres, at least 1, default 50), resolves once it is loaded and stops the scene either way. Rejects with code VARION_SCENE_LOAD_BUSY while another loadMapArea runs, VARION_SCENE_LOAD_REFUSED when GTA refuses, VARION_TIMEOUT after timeoutMs (default 5000) or VARION_RESOURCE_STOPPED. */
    loadMapArea(pos: Vector3Like, radius?: number, timeoutMs?: number): Promise<void>;
    readonly Marker: typeof UtilsMarker;
    /** v * scalar as a plain object; a non-number scalar or component counts as 0. */
    mul(v: Vector3Like, scalar: number): Vector3Like;
    /** (-x, -y, -z) as a plain object; a non-numeric component counts as 0. */
    neg(v: Vector3Like): Vector3Like;
    readonly NextTick: typeof UtilsNextTick;
    /** v scaled to length 1 as a plain object; (0, 0, 0) when its length is below 0.000001. */
    normalize(v: Vector3Like): Vector3Like;
    /** Radians to degrees; a non-number counts as 0. */
    radToDeg(radians: number): number;
    /** A random whole number from ceil(min) to floor(max), both included (Math.random); ceil(min) when max is below it. */
    randomInt(min: number, max: number): number;
    /** Takes a high-resolution headshot (REGISTER_PEDHEADSHOT_HIRES) of a ped or player, by script handle or an object whose scriptID is read again until it is set, and resolves its PNG as base64; the headshot is unregistered afterwards. Rejects when no headshot is ready within 10 s or its capture fails, and with a TypeError for a number that is not a positive whole number. */
    registerPedheadshot3Base64(ped: number | { scriptID: number }): Promise<string>;
    /** Takes a headshot (REGISTER_PEDHEADSHOT) of a ped or player, by script handle or an object whose scriptID is read again until it is set, and resolves its PNG as base64; the headshot is unregistered afterwards. Rejects when no headshot is ready within 10 s or its capture fails, and with a TypeError for a number that is not a positive whole number. */
    registerPedheadshotBase64(ped: number | { scriptID: number }): Promise<string>;
    /** Takes a headshot on a transparent background (REGISTER_PEDHEADSHOT_TRANSPARENT) of a ped or player, by script handle or an object whose scriptID is read again until it is set, and resolves its PNG as base64; the headshot is unregistered afterwards. Rejects when no headshot is ready within 10 s or its capture fails, and with a TypeError for a number that is not a positive whole number. */
    registerPedheadshotTransparentBase64(ped: number | { scriptID: number }): Promise<string>;
    /** Requests an animation dictionary and resolves once GTA has loaded it, checking about once a frame. Rejects after timeoutMs (default 5000; code VARION_TIMEOUT), when a native call fails, or when the resource stops (VARION_RESOURCE_STOPPED). */
    requestAnimDict(name: string, timeoutMs?: number): Promise<void>;
    /** Requests an animation set (REQUEST_ANIM_SET) and resolves once GTA has loaded it, checking about once a frame. Rejects after timeoutMs (default 5000; code VARION_TIMEOUT), when a native call fails, or when the resource stops (VARION_RESOURCE_STOPPED). */
    requestAnimSet(name: string, timeoutMs?: number): Promise<void>;
    /** Requests a clip set (REQUEST_CLIP_SET) and resolves once GTA has loaded it, checking about once a frame. Rejects after timeoutMs (default 5000; code VARION_TIMEOUT), when a native call fails, or when the resource stops (VARION_RESOURCE_STOPPED). */
    requestClipSet(name: string, timeoutMs?: number): Promise<void>;
    /** Requests a cutscene (REQUEST_CUTSCENE with flags, 8 by default) and resolves once HAS_CUTSCENE_LOADED reports it loaded. Rejects after timeoutMs (default 5000; code VARION_TIMEOUT), when a native call fails, or when the resource stops (VARION_RESOURCE_STOPPED). */
    requestCutscene(name: string, flags?: number, timeoutMs?: number): Promise<void>;
    /** Requests a model by name or hash and resolves once GTA has loaded it (waitForModel without the hash). Rejects after timeoutMs (default 5000, at least 500; code VARION_TIMEOUT), when a native call fails, or when the resource stops (VARION_RESOURCE_STOPPED). */
    requestModel(model: string | number, timeoutMs?: number): Promise<void>;
    /** The squared distance between two points; a missing or non-numeric component counts as 0. */
    squaredDistance(a: Vector3Like, b: Vector3Like): number;
    /** a - b component-wise, as a plain object; a missing or non-numeric component counts as 0. */
    sub(a: Vector3Like, b: Vector3Like): Vector3Like;
    readonly Timeout: typeof UtilsTimeout;
    readonly Timer: typeof UtilsTimer;
    /** The length of v; a missing or non-numeric component counts as 0. */
    vectorLength(v: Vector3Like): number;
    /** Resolves after that many milliseconds (default 0: the next frame); timers are checked once a frame. Rejects with code VARION_RESOURCE_STOPPED when the resource stops first. */
    wait(milliseconds?: number): Promise<void>;
    /** Calls predicate now and then about once a frame, awaiting a Promise it returns, and resolves to its first truthy value. Rejects when it throws, after timeoutMs (2000 by default; code VARION_TIMEOUT) or when the resource stops (VARION_RESOURCE_STOPPED); a predicate that is not a function rejects with a TypeError. */
    waitFor<T>(predicate: () => T, timeoutMs?: number): Promise<Exclude<Awaited<T>, false | 0 | "" | null | undefined>>;
};

/** Runtime path: `varion.Utils.ConsoleCommand` */
export class UtilsConsoleCommand {
    /** Registers a command of this client's F8 console: `callback` gets the words after the name as strings. The name is compared in lower case; a callback that is not a function throws a `TypeError`. */
    constructor(name: string, callback: (...args: string[]) => void);
    /** Stops answering the command; later calls do nothing. */
    destroy(): void;
    /** The command name in lower case. Assigning another changes which command it answers (give it in lower case). */
    name: string;
}

/** Runtime path: `varion.Utils.EveryTick` */
export class UtilsEveryTick {
    /** Runs the callback every tick until `destroy()`. */
    constructor(callback: () => void);
    /** Stops the calls every frame; later calls do nothing. */
    destroy(): void;
    /** The id varion.everyTick gave this callback: clearEveryTick and clearTimer take it too. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.Interval` */
export class UtilsInterval {
    /** Repeats the callback until `destroy()`. The delay defaults to zero milliseconds. */
    constructor(callback: () => void, ms?: number);
    /** Stops the repeated calls; later calls do nothing. */
    destroy(): void;
    /** The id varion.setInterval gave this timer: clearInterval and clearTimer take it too. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.Keybind` */
export class UtilsKeybind {
    /** Accepts a key code, a `KeyCode` name or an array of either. The callback runs on `keyup` by default or on `keydown` if requested. `destroy()` removes the listener. An invalid callback throws `TypeError`. */
    constructor(keyCode: number | string | (number | string)[], callback: () => void, eventType?: "keydown" | "keyup");
    /** Stops listening, through the event eventType names at that moment; later calls do nothing. */
    destroy(): void;
    /** The event it listens to, "keyup" or "keydown" (anything else counts as "keyup"). Assigning moves the listener to the new event, and destroy() then removes it from there. */
    eventType: "keydown" | "keyup";
    /** The virtual key codes it answers to; adding to or removing from the set changes that. */
    keys: Set<number>;
}

/** Runtime path: `varion.Utils.Marker` */
export class UtilsMarker {
    /** Draws a GTA marker every frame only for this client, in every dimension, until destroy(). Defaults: type 1, scale 1, colour 255, 255, 255, 180, no direction or rotation; a type or scale component of 0 is kept, as only a missing or non-numeric one takes the default. */
    constructor(pos: Vector3Like, options?: IMarkerOptions);
    /** Bobs the marker up and down; options.bobUpAndDown, false by default. */
    bobUpAndDown: boolean;
    /** Colour, read every frame and clamped to 0..255 when drawn (a missing alpha draws as 255); options.color, {r: 255, g: 255, b: 255, a: 180} by default. */
    color: { r: number; g: number; b: number; a?: number };
    /** Stops drawing it for good and sets visible to false. */
    destroy(): void;
    /** Direction vector passed to DRAW_MARKER, read every frame; options.dir, {0, 0, 0} by default. A non-numeric component draws as 0. */
    dir: Vector3Like;
    /** DRAW_MARKER's drawOnEnts flag; options.drawOnEnts, false by default. */
    drawOnEnts: boolean;
    /** Draws the marker once now (DRAW_MARKER) when visible; the marker already calls it every frame until destroy(), so a call of your own draws it twice in that frame. */
    drawThisFrame(): void;
    /** Turns the marker to face the camera; options.faceCamera, false by default. */
    faceCamera: boolean;
    /** DRAW_MARKER's p19 argument; options.p19, 2 by default. */
    p19: number;
    /** Where it is drawn, read every frame and in every dimension; a non-numeric component draws as 0. */
    pos: Vector3Like;
    /** Rotation in degrees passed to DRAW_MARKER, read every frame; options.rot, {0, 0, 0} by default. */
    rot: Vector3Like;
    /** Spins the marker; options.rotate, false by default. */
    rotate: boolean;
    /** Size on each axis; options.scale may be a vector or one number for all three, {1, 1, 1} by default. A component of 0 is drawn as 0; one missing or not a number draws as 1. */
    scale: Vector3Like;
    /** Texture dictionary for DRAW_MARKER, null for the marker's own texture; options.textureDict. */
    textureDict: string | null;
    /** Texture name for DRAW_MARKER, null for the marker's own texture; options.textureName. */
    textureName: string | null;
    /** Marker type (MarkerType); options.type, 1 when missing or not a number, so 0 (a cone) is kept. */
    type: number;
    /** Whether it is drawn; options.visible, true by default. destroy() sets it to false. */
    visible: boolean;
}

/** Runtime path: `varion.Utils.NextTick` */
export class UtilsNextTick {
    /** Runs the callback once on the next tick unless cancelled with `destroy()`. */
    constructor(callback: () => void);
    /** Cancels the call if it has not run yet; later calls do nothing. */
    destroy(): void;
    /** The id varion.nextTick gave this callback: clearNextTick and clearTimer take it too. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.Timeout` */
export class UtilsTimeout {
    /** Runs the callback once after the delay in milliseconds. Use `destroy()` to cancel. */
    constructor(callback: () => void, ms?: number);
    /** Cancels the call if it has not run yet; later calls do nothing. */
    destroy(): void;
    /** The id varion.setTimeout gave this timer: clearTimeout and clearTimer take it too. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.Timer` */
export class UtilsTimer {
    /** Starts a timer that calls `callback` every `ms` milliseconds, or once when `once` is true; a negative or non-numeric `ms` is 0. A callback that is not a function throws a `TypeError`; `destroy()` stops it. */
    constructor(callback: () => void, ms: number, once?: boolean);
    /** Cancels the timer; later calls do nothing. */
    destroy(): void;
    /** The id varion.setTimeout or varion.setInterval gave it; varion.clearTimer(id) cancels it too. */
    readonly id: number;
}

export class Vector2 {
    /** Creates a 2D vector from two numbers, an array, an object with x, y, or one number for both; a missing or non-numeric component is 0, so `new Vector2()` is 0, 0. */
    constructor(x: number, y: number);
    constructor(value?: number);
    constructor(xy: number[]);
    constructor(v: Vector2Like);
    /** `Vector2(0, -1)`. */
    static readonly down: Vector2;
    /** Reads `[x, y]` in order. Missing components become 0. */
    static fromArray(values: readonly number[]): Vector2;
    /** Copies the components `x, y` into a new vector. */
    static fromObject(value: { x: number; y: number }): Vector2;
    /** `Vector2(-1, 0)`. */
    static readonly left: Vector2;
    /** `Vector2(-Infinity, -Infinity)`. */
    static readonly negativeInfinity: Vector2;
    /** `Vector2(1, 1)`. */
    static readonly one: Vector2;
    /** `Vector2(Infinity, Infinity)`. */
    static readonly positiveInfinity: Vector2;
    /** `Vector2(1, 0)`. */
    static readonly right: Vector2;
    /** `Vector2(0, 1)`. */
    static readonly up: Vector2;
    /** `Vector2(0, 0)`. */
    static readonly zero: Vector2;
    /** The sum with the argument, component-wise, as a new Vector2. The argument is x, y; an array; an object with x, y; or one number for both; a non-numeric component counts as 0. */
    add(x: number, y: number): Vector2;
    add(value: Vector2Like | number[] | number): Vector2;
    /** The angle to the other vector in radians, 0..π, or 0 when either has length 0. Accepts x, y, a vector, an array or one number for both components. */
    angleTo(x: number, y: number): number;
    angleTo(value: Vector2Like | number[] | number): number;
    /** angleTo in degrees, 0..180. */
    angleToDegrees(x: number, y: number): number;
    angleToDegrees(value: Vector2Like | number[] | number): number;
    /** The distance to the point. Accepts x, y, a vector, an array or one number for both components. */
    distanceTo(x: number, y: number): number;
    distanceTo(value: Vector2Like | number[] | number): number;
    /** The squared distance to the point. Accepts the same arguments as distanceTo. */
    distanceToSquared(x: number, y: number): number;
    distanceToSquared(value: Vector2Like | number[] | number): number;
    /** A new Vector2: this divided by (x, y), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. A zero divisor component throws an Error "Division by zero". */
    div(x: number, y: number): Vector2;
    div(value: Vector2Like | number[] | number): Vector2;
    /** The dot product with the argument: x, y; an array; an object with x, y; or one number for both components. */
    dot(x: number, y: number): number;
    dot(value: Vector2Like | number[] | number): number;
    /** (1 / x, 1 / y) as a new Vector2 (1 / 0 is Infinity). */
    inverse(): Vector2;
    /** The range-first overload checks each axis. The value-first overload checks Euclidean distance. */
    isInRange(value: Vector2Like | number[] | number, range: number): boolean;
    isInRange(range: number, value: Vector2Like | number[]): boolean;
    isInRange(range: number, x: number, y: number): boolean;
    /** Its length, Math.hypot(x, y). */
    readonly length: number;
    /** Squared length, without computing a square root. */
    readonly lengthSquared: number;
    /** this + (value - this) * ratio as a new Vector2; ratio is not clamped. */
    lerp(value: Vector2Like | number[] | number, ratio: number): Vector2;
    lerp(ratio: number, value: Vector2Like | number[]): Vector2;
    lerp(ratio: number, x: number, y: number): Vector2;
    /** This multiplied by the argument, component-wise, as a new Vector2 (one number scales the vector). The argument is x, y; an array; an object with x, y; or one number for both. */
    mul(x: number, y: number): Vector2;
    mul(value: Vector2Like | number[] | number): Vector2;
    /** (-x, -y) as a new Vector2. */
    negative(): Vector2;
    /** A new Vector2 of length 1 in the same direction; for a zero vector, a new zero vector. */
    normalize(): Vector2;
    /** Returns a new unit vector in the same direction. A zero vector gives a new zero vector. */
    readonly normalized: Vector2;
    /** The difference with the argument, component-wise, as a new Vector2. The argument is x, y; an array; an object with x, y; or one number for both; a non-numeric component counts as 0. */
    sub(x: number, y: number): Vector2;
    sub(value: Vector2Like | number[] | number): Vector2;
    /** [x, y]. */
    toArray(): [number, number];
    /** Each component multiplied by 180 / π (radians to degrees), as a new Vector2. */
    toDegrees(): Vector2;
    /** A new Vector2 with each component rounded to precision decimals (4 by default); a precision outside 0..100 throws a RangeError. */
    toFixed(precision?: number): Vector2;
    /** Each component multiplied by π / 180 (degrees to radians), as a new Vector2. */
    toRadians(): Vector2;
    /** Text such as "Vector2{ x: 1.0000, y: 2.0000 }", four decimals per component. */
    toString(): string;
    /** The x component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    x: number;
    /** The y component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    y: number;
}

export class Vector3 {
    /** Creates a 3D vector from three numbers, an array, an object with x, y, z (another Vector3 among them), or one number for all three; a missing or non-numeric component is 0, so `new Vector3()` is 0, 0, 0. */
    constructor(x: number, y: number, z?: number);
    constructor(value?: number);
    constructor(xyz: number[]);
    constructor(v: Vector3Like);
    /** `Vector3(0, -1, 0)`. */
    static readonly back: Vector3;
    /** `Vector3(0, 0, -1)`. */
    static readonly down: Vector3;
    /** `Vector3(0, 1, 0)`. */
    static readonly forward: Vector3;
    /** Reads `[x, y, z]` in order. Missing components become 0. */
    static fromArray(values: readonly number[]): Vector3;
    /** Copies the components `x, y, z` into a new vector. */
    static fromObject(value: Vector3Like): Vector3;
    /** `Vector3(-1, 0, 0)`. */
    static readonly left: Vector3;
    /** `Vector3(-Infinity, -Infinity, -Infinity)`. */
    static readonly negativeInfinity: Vector3;
    /** `Vector3(1, 1, 1)`. */
    static readonly one: Vector3;
    /** `Vector3(Infinity, Infinity, Infinity)`. */
    static readonly positiveInfinity: Vector3;
    /** `Vector3(1, 0, 0)`. */
    static readonly right: Vector3;
    /** `Vector3(0, 0, 1)`. */
    static readonly up: Vector3;
    /** `Vector3(0, 0, 0)`. */
    static readonly zero: Vector3;
    /** The sum with the argument, component-wise, as a new Vector3. The argument is x, y, z; an array; an object with x, y, z; or one number for all three; a non-numeric component counts as 0. */
    add(x: number, y: number, z: number): Vector3;
    add(value: Vector3Like | number[] | number): Vector3;
    /** The angle to the other vector in radians, 0..π, or 0 when either has length 0. Accepts x, y, z, a vector, an array or one number for all components. */
    angleTo(x: number, y: number, z: number): number;
    angleTo(value: Vector3Like | number[] | number): number;
    /** angleTo in degrees, 0..180. */
    angleToDegrees(x: number, y: number, z: number): number;
    angleToDegrees(value: Vector3Like | number[] | number): number;
    /** The cross product of this vector and the argument as a new Vector3. The argument is x, y, z; an array; an object with x, y, z; or one number for all three. */
    cross(x: number, y: number, z: number): Vector3;
    cross(value: Vector3Like | number[] | number): Vector3;
    /** The distance to the point. Accepts x, y, z, a vector, an array or one number for all components. */
    distanceTo(x: number, y: number, z: number): number;
    distanceTo(value: Vector3Like | number[] | number): number;
    /** The squared distance to the point. Accepts the same arguments as distanceTo. */
    distanceToSquared(x: number, y: number, z: number): number;
    distanceToSquared(value: Vector3Like | number[] | number): number;
    /** A new Vector3: this divided by (x, y, z), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. A zero divisor component throws an Error "Division by zero". */
    div(x: number, y: number, z: number): Vector3;
    div(value: Vector3Like | number[] | number): Vector3;
    /** The dot product with the argument: x, y, z; an array; an object with x, y, z; or one number for all three components. */
    dot(x: number, y: number, z: number): number;
    dot(value: Vector3Like | number[] | number): number;
    /** (1 / x, 1 / y, 1 / z) as a new Vector3 (1 / 0 is Infinity). */
    inverse(): Vector3;
    /** The range-first overload checks each axis. The value-first overload checks Euclidean distance. */
    isInRange(value: Vector3Like | number[] | number, range: number): boolean;
    isInRange(range: number, value: Vector3Like | number[]): boolean;
    isInRange(range: number, x: number, y: number, z: number): boolean;
    /** Its length, Math.hypot(x, y, z). */
    readonly length: number;
    /** Squared length, without computing a square root. */
    readonly lengthSquared: number;
    /** this + (value - this) * ratio as a new Vector3; ratio is not clamped. */
    lerp(value: Vector3Like | number[] | number, ratio: number): Vector3;
    lerp(ratio: number, value: Vector3Like | number[]): Vector3;
    lerp(ratio: number, x: number, y: number, z: number): Vector3;
    /** This multiplied by the argument, component-wise, as a new Vector3 (one number scales the vector). The argument is x, y, z; an array; an object with x, y, z; or one number for all three. */
    mul(x: number, y: number, z: number): Vector3;
    mul(value: Vector3Like | number[] | number): Vector3;
    /** (-x, -y, -z) as a new Vector3. */
    negative(): Vector3;
    /** A new Vector3 of length 1 in the same direction; for a zero vector, a new zero vector. */
    normalize(): Vector3;
    /** Returns a new unit vector in the same direction. A zero vector gives a new zero vector. */
    readonly normalized: Vector3;
    /** The difference with the argument, component-wise, as a new Vector3. The argument is x, y, z; an array; an object with x, y, z; or one number for all three; a non-numeric component counts as 0. */
    sub(x: number, y: number, z: number): Vector3;
    sub(value: Vector3Like | number[] | number): Vector3;
    /** [x, y, z]. */
    toArray(): [number, number, number];
    /** Each component multiplied by 180 / π (radians to degrees), as a new Vector3. */
    toDegrees(): Vector3;
    /** A new Vector3 with each component rounded to precision decimals (4 by default); a precision outside 0..100 throws a RangeError. */
    toFixed(precision?: number): Vector3;
    /** Each component multiplied by π / 180 (degrees to radians), as a new Vector3. */
    toRadians(): Vector3;
    /** Text such as "Vector3{ x: 1.0000, y: 2.0000, z: 3.0000 }", four decimals per component. */
    toString(): string;
    /** The x component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    x: number;
    /** The y component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    y: number;
    /** The z component, a plain number: the constructor turns a non-number into 0, assigning does not check it. */
    z: number;
}

export class Vehicle {
    private constructor();
    /** instanceof Vehicle holds for every Vehicle and every NativeVehicle. */
    static [Symbol.hasInstance](value: unknown): value is Vehicle | NativeVehicle;
    /** The vehicles of the old path this client knows, streamed in or not, then the native vehicles its GTA has now; LocalVehicles are not included. */
    static readonly all: Array<Vehicle | NativeVehicle>;
    /** The number of Vehicle.all. */
    static readonly count: number;
    /** A vehicle of the old path by its server id, else a native vehicle by the id server scripts know it by; null when this client has neither. */
    static get(id: number): Vehicle | NativeVehicle | null;
    /** The same as Vehicle.get. */
    static getByID(id: number): Vehicle | NativeVehicle | null;
    /** The same as Vehicle.get: on the client the remote id is the server id. */
    static getByRemoteID(id: number): Vehicle | NativeVehicle | null;
    /** The vehicle with this GTA handle: an old-path one streamed in, a LocalVehicle this client made or a native one; null for any other handle. */
    static getByScriptID(scriptID: number): Vehicle | NativeVehicle | LocalVehicle | null;
    /** Those of Vehicle.all whose isStreamedIn is true: the server streams them to this client (a native vehicle: its GTA has it). */
    static readonly streamedIn: Array<Vehicle | NativeVehicle>;
    /** Shows the ABS lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    absLight: boolean;
    /** Alpha 0–255 of its GTA entity (GET_ENTITY_ALPHA) by the newest snapshot; 255 while it is not streamed in. */
    readonly alpha: number;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Shows the battery lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    batteryLight: boolean;
    /** Whether the server has its collision on, by the newest snapshot; true when the server sent none. */
    readonly collision: boolean;
    /** Removes the key from this client's own data on it (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Drops the key from this client's copy of its stream-synced data (setStreamSyncedMeta on the server), without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteStreamSyncedMetaData(key: string): void;
    /** Drops the key from this client's copy of its synced data (setSyncedMeta on the server), without an event. A client cannot change the server's data: nothing is sent, and the server's next change of the key brings it back. */
    deleteSyncedMetaData(key: string): void;
    /** Refuses at once with a warning: this is the server's entity, destroyed on the server; a client script destroys only its own local objects (LocalVehicle and the like have their own destroy). Nothing in the game is changed. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** A local assignment changes the script value until the server changes dimension or the entity leaves. Rendering and streaming still use the server dimension. Numbers are truncated, other values become zero. */
    get dimension(): number;
    set dimension(value: number);
    /** Engine health (GET_VEHICLE_ENGINE_HEALTH, a whole number) by its last sync; 1000 before the first. */
    readonly engineHealth: number;
    /** Shows the engine lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    engineLight: boolean;
    /** Whether its engine runs (GET_IS_VEHICLE_ENGINE_RUNNING on the client that simulates it), by its last sync. */
    readonly engineOn: boolean;
    /** Current local engine temperature or zero if unavailable. Another owner’s next update may replace your value. Absolute values at or above 100000 are ignored. Non-finite values throw `TypeError`. */
    engineTemperature: number;
    /** Whether its GTA entity exists on this client: false while it has none here (not streamed in) and once the snapshots stop listing it; otherwise what the newest snapshot found (DOES_ENTITY_EXIST). */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Freezes (true) or releases its GTA entity on this client (FREEZE_ENTITY_POSITION); resolves false when it has no GTA entity here or GTA refused. The frozen property does not change. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Whether the server has it frozen, by the newest snapshot; false when the server sent none. Assigning freezes or frees this client's GTA copy (FREEZE_ENTITY_POSITION); the value assigned reads back until the server changes its own flag or the entity leaves. */
    get frozen(): boolean;
    set frozen(value: boolean);
    /** Local fuel level or zero if unavailable. Writes also update the empty-tank flag. The owner’s next update may replace your value. Values below zero or at least 100000 are ignored. Non-finite values throw `TypeError`. */
    fuelLevel: number;
    /** Current gear by its last sync. Assigning a finite number (truncated, clamped to 0-255; else a TypeError) writes it into this client's GTA vehicle (the current-gear field, as LocalVehicle's gear) and reads back until the next sync. On a copy of a car another client simulates, its owner's next report sets it back. */
    get gear(): number;
    set gear(value: number);
    /** The value setMeta stored under the key on this client, the same value that was stored; undefined for none. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleMeta, K>;
    /** The keys of this client's own data on it (setMeta). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Resolves at once with speed. */
    getSpeedAsync(): Promise<number | null>;
    /** The same as getStreamSyncedMetaData: the server's stream-synced value under the key, decoded; undefined for none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** Returns the decoded value or `undefined` if absent. Server references resolve to local objects. Local overrides read back as set. Values clear on stream-out. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** The keys of the stream-synced data this client has for it. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The same as getStreamSyncedMetaDataKeys. */
    getStreamSyncedMetaKeys(): string[];
    /** The same as getSyncedMetaData: the server's synced value under the key, decoded; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** The value the server set as synced data on it (setSyncedMeta), decoded, with a server object in it resolved to this client's object; undefined for none. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** The keys of the synced data (setSyncedMeta on the server) this client has for it. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** The same as getSyncedMeta: the server's synced value under the key, decoded; undefined for none. */
    getVariable<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** The camber of wheel 0–7 as this client's GTA copy has it (else the server's synced value); 0 for a wheel it does not have or does not know. */
    getWheelCamber(wheel: number): number;
    /** One bit (0..15) of the wheel’s flag word in GTA (0x10, bit 4, is a powered wheel); false without a GTA vehicle here. Wheel 0..7, else a RangeError. */
    getWheelConfigFlag(wheel: number, flag: number): boolean;
    /** One bit (0..31) of the wheel’s dynamic flag word in GTA (CWheel’s word GTA itself clears and sets as the wheel runs; bit 2 while the car is given throttle); false without a GTA vehicle here. Wheel 0..7, else a RangeError. */
    getWheelDynamicFlag(wheel: number, flag: number): boolean;
    /** The height of wheel 0–7 as this client's GTA copy has it (else the server's synced value); 0 for a wheel it does not have or does not know. */
    getWheelHeight(wheel: number): number;
    /** The rim radius of wheel 0–7 as this client's GTA copy has it (else the server's synced value); 0 for a wheel it does not have or does not know. */
    getWheelRimRadius(wheel: number): number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index of the surface material under wheel 0–7, read from this client's GTA copy; 0 when unknown. */
    getWheelSurfaceMaterial(wheel: number): number;
    /** The track width of wheel 0–7 as this client's GTA copy has it (else the server's synced value); 0 for a wheel it does not have or does not know. */
    getWheelTrackWidth(wheel: number): number;
    /** The tyre radius of wheel 0–7 as this client's GTA copy has it (else the server's synced value); 0 for a wheel it does not have or does not know. */
    getWheelTyreRadius(wheel: number): number;
    /** The tyre width of wheel 0–7 as this client's GTA copy has it (else the server's synced value); 0 for a wheel it does not have or does not know. */
    getWheelTyreWidth(wheel: number): number;
    /** The first write gives this vehicle a private handling copy until the session ends. Each read returns a fresh object. Writes warn and have no effect if the vehicle is unavailable or the copy fails. */
    readonly handling: HandlingData;
    /** Whether this client's own data on it (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** The same as hasStreamSyncedMetaData. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Whether this client has stream-synced data under the key for it. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMetaData. */
    hasSyncedMeta(key: string): boolean;
    /** Whether this client has synced data (setSyncedMeta on the server) under the key for it. */
    hasSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasVariable(key: string): boolean;
    /** Its heading in degrees: rot.z by the newest snapshot. */
    readonly heading: number;
    /** Its server id, by which its class's get finds it. */
    readonly id: number;
    /** VehicleIndicatorLights bits (0–255). Only the owner synchronizes left and right indicators. Other bits stay local. The next update may replace local changes. Non-integers and out-of-range values throw `RangeError`. */
    indicatorLights: number;
    /** Whether it is wrecked: IS_ENTITY_DEAD by the newest snapshot while it has a GTA entity here, else the destroyed flag of its owner's sync. */
    readonly isDead: boolean;
    /** Asks the game whether the vehicle is wrecked (IS_ENTITY_DEAD) through its GTA entity; null without a GTA entity here or when the game does not answer within 150 ms. */
    isDeadAsync(): Promise<boolean | null>;
    /** Whether its last sync marks it destroyed: the client that simulates it read engine health -4000 or below or body health 0. */
    readonly isDestroyed: boolean;
    /** Always false: a vehicle of the old path (a NativeVehicle reads true). */
    readonly isNative: false;
    /** Always true: the server made it. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client (scriptID is not 0), by the newest snapshot. */
    readonly isSpawned: boolean;
    /** Whether the server streams it to this client and the newest snapshot did not find its GTA entity gone; false once the snapshots stop listing it. It may still wait for its GTA entity (see isSpawned). */
    readonly isStreamedIn: boolean;
    /** Door lock status by its last sync (GET_VEHICLE_DOOR_LOCK_STATUS, 0–10, as VehicleLockState). */
    readonly lockState: number;
    /** Its top gear read from this client's GTA copy of it; 0 while it is not streamed in or the field could not be read. */
    readonly maxGear: number;
    /** A new plain object of this client's own data on it (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomVehicleMeta>;
    /** Its model hash as the server gave it. */
    readonly model: number;
    /** GET_ENTITY_MODEL of its GTA entity by the newest snapshot, unsigned; 0 while it is not streamed in. */
    readonly nativeModel: number;
    /** The player whose client simulates it (its network owner), by the newest snapshot; null for none. */
    readonly netOwner: PlayerLocal | Player | null;
    /** Local oil level or zero if unavailable. The owner’s next update may replace your value. Values below zero or at least 100000 are ignored. Non-finite values throw `TypeError`. */
    oilLevel: number;
    /** Shows the oil lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    oilLight: boolean;
    /** Shows the petrol lamp override or the last dashboard reading, default false. An override applies while the local player drives, until `resetDashboardLights` or session end. Warns once if the vehicle or dashboard is unavailable. */
    petrolLight: boolean;
    /** Petrol tank health (GET_VEHICLE_PETROL_TANK_HEALTH, a whole number) by its last sync; 1000 before the first. */
    readonly petrolTankHealth: number;
    /** Its position by the newest snapshot: read from GTA while it is streamed in, else the last synced one. */
    readonly pos: Vector3;
    /** The same as id. */
    readonly remoteId: number;
    /** The same as id. */
    readonly remoteID: number;
    /** Resets the alpha of its GTA entity on this client (RESET_ENTITY_ALPHA); resolves false when it has no GTA entity here or GTA refused. */
    resetAlpha(): Promise<boolean>;
    /** The dashboard lamps back to GTA’s own: what a script set on this vehicle is dropped. */
    resetDashboardLights(): void;
    /** Its rotation in radians (z is the heading) by the newest snapshot: read from GTA while it is streamed in, else the last synced one. */
    readonly rot: Vector3;
    /** Engine revs 0-1 by its last sync, in steps of 1/255. Assigning a finite number (clamped to 0-1; else a TypeError) writes it into this client's GTA vehicle (the current-rpm field, in GTA's 1/255 steps) and reads back until the next sync. On a copy of a car another client simulates, its owner's next report sets it back. */
    get rpm(): number;
    set rpm(value: number);
    /** Its GTA handle on this client by the newest snapshot; 0 while it has no GTA entity here and once the snapshots stop listing it. */
    readonly scriptID: number;
    /** Its seats including the driver's (GET_VEHICLE_MAX_NUMBER_OF_PASSENGERS + 1), read when this client created it in GTA; 0 before that. */
    readonly seatCount: number;
    /** Sets the alpha of its GTA entity on this client (SET_ENTITY_ALPHA): alpha is clamped to 0–255 and made whole (a non-number counts as 0) and skin is passed on as the native's skin flag. Resolves false when it has no GTA entity here or GTA refused. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Burnout mode: while it is on, accelerating spins the driven wheels with the others braked, and the vehicle stays where it is; false gives the wheels back. It takes effect in the game that simulates the vehicle, the driver's; nothing while it has no GTA vehicle here. Anything but true or false throws a TypeError. */
    setBurnout(toggle: boolean): void;
    /** Turns collision of its GTA entity on or off on this client (SET_ENTITY_COLLISION); keepPhysics defaults to true. Resolves false when it has no GTA entity here or GTA refused. The collision property does not change. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores the value under the key on this client and fires metaChange; an object given alone sets each of its entries. The data never leaves the client; an entity's is cleared when the server streams it out of this client and when the session ends. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomVehicleMeta>): void;
    /** Moves its GTA entity on this client (SET_ENTITY_COORDS, clearing the area) and resolves true once that ran; false when it has no GTA entity here or GTA refused. The server is not told. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Turns its GTA entity on this client (radians; SET_ENTITY_ROTATION gets degrees, rotation order 2) and resolves true once that ran; false when it has no GTA entity here or GTA refused. The server is not told. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Changes this client’s copy without sending an event. A server update to the same key replaces the local value. Streaming the entity out clears it. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>): void;
    /** Sets its gears up again from its handling, as GTA does when it makes the vehicle (MODIFY_VEHICLE_TOP_SPEED with 0, which also drops a top speed change made with that native); nothing while it has no GTA vehicle here. */
    setupTransmission(): void;
    /** Shows or hides its GTA entity on this client with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false when it has no GTA entity here or GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Writes the camber of wheel 0–7 into its GTA copy on this client only; ignored for a wheel outside 0–7, a value that is not finite or beyond ±100, and while it has no GTA entity here. The next snapshot reads the value back from GTA. */
    setWheelCamber(wheel: number, value: number): void;
    /** Sets or clears one bit (0..15) of the wheel’s flag word in this client’s GTA vehicle, the other bits kept. Wheel 0..7, else a RangeError. */
    setWheelConfigFlag(wheel: number, flag: number, value: boolean): void;
    /** Sets or clears one bit (0..31) of the wheel’s dynamic flag word in this client’s GTA vehicle, the other bits kept; GTA may set the bit anew on the wheel’s next step. Wheel 0..7, else a RangeError. */
    setWheelDynamicFlag(wheel: number, flag: number, value: boolean): void;
    /** Writes the height of wheel 0–7 into its GTA copy on this client only; ignored for a wheel outside 0–7, a value that is not finite or beyond ±100, and while it has no GTA entity here. The next snapshot reads the value back from GTA. */
    setWheelHeight(wheel: number, value: number): void;
    /** Writes the rim radius of wheel 0–7 into its GTA copy on this client only; ignored for a wheel outside 0–7, a value that is not finite or beyond ±100, and while it has no GTA entity here. The next snapshot reads the value back from GTA. */
    setWheelRimRadius(wheel: number, value: number): void;
    /** Writes the track width of wheel 0–7 into its GTA copy on this client only; ignored for a wheel outside 0–7, a value that is not finite or beyond ±100, and while it has no GTA entity here. The next snapshot reads the value back from GTA. */
    setWheelTrackWidth(wheel: number, value: number): void;
    /** Writes the tyre radius of wheel 0–7 into its GTA copy on this client only; ignored for a wheel outside 0–7, a value that is not finite or beyond ±100, and while it has no GTA entity here. The next snapshot reads the value back from GTA. */
    setWheelTyreRadius(wheel: number, value: number): void;
    /** Writes the tyre width of wheel 0–7 into its GTA copy on this client only; ignored for a wheel outside 0–7, a value that is not finite or beyond ±100, and while it has no GTA entity here. The next snapshot reads the value back from GTA. */
    setWheelTyreWidth(wheel: number, value: number): void;
    /** Mean wheel speed in m/s, negative in reverse. Wheelspin or locking may make this differ from vehicle speed. Returns zero without a local vehicle, wheels or readable wheel data. */
    readonly speed: number;
    /** Its velocity in m/s from its last sync, by the newest snapshot. */
    readonly speedVector: Vector3Like;
    /** Steering angle in degrees by its last sync. Assigning a finite number of degrees (clamped to -180..180; else a TypeError) writes it into this client's GTA vehicle and reads back until the next sync; GTA steers it back unless the engine is off and the write is repeated every tick. On a copy of a car another client simulates, its owner's next report sets it back. */
    get steeringAngle(): number;
    set steeringAngle(value: number);
    /** Whether the server streams it to this client, by the newest snapshot; false once the snapshots stop listing it. */
    readonly streamed: boolean;
    /** A new plain object of the stream-synced data this client has for it on each read. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomVehicleStreamSyncedMeta>;
    /** Always 1 (BaseObjectType.Vehicle). */
    readonly type: number;
    /** Whether this client still has it: the newest snapshot lists it (the same entity, not another under its id) and did not find its GTA entity gone; a kept object turns false once the snapshots stop listing it. */
    readonly valid: boolean;
    /** Whether it is visible: IS_ENTITY_VISIBLE by the newest snapshot while it is streamed in, else the server's setting (true when none was sent). */
    readonly visible: boolean;
    /** How many wheels its GTA copy on this client has (at most 8), else as the server's wheel layout says; 0 when unknown. A setWheel… call does not change it, and one for a wheel past it is not sent. */
    readonly wheelsCount: number;
}

export const VehicleIndicatorLights: {
    readonly BlinkLeft: 1;
    readonly BlinkPermBoth: 4;
    readonly BlinkRight: 2;
    readonly Interior: 64;
    readonly None: 0;
    readonly StaticBoth: 8;
};

export const VehicleLockState: {
    readonly CanBeBrokenInto: 7;
    readonly CanBeBrokenIntoPersist: 8;
    readonly CannotBeTriedToEnter: 10;
    readonly ForceDoorsShut: 6;
    readonly InitiallyLocked: 5;
    readonly Locked: 2;
    readonly LockedCanBeDamaged: 7;
    readonly LockedForPlayer: 3;
    readonly LockoutPlayerOnly: 3;
    readonly LockPlayerInside: 4;
    readonly None: 0;
    readonly StickPlayerInside: 4;
    readonly Unlocked: 1;
};

export class VirtualEntity {
    private constructor();
    /** The server's virtual entities streamed in to this client now (it holds no others); a new array on each read. */
    static readonly all: VirtualEntity[];
    /** The virtual entity with this server id among those streamed in; null for none. */
    static get(id: number): VirtualEntity | null;
    /** The same as VirtualEntity.get. */
    static getByRemoteID(id: number): VirtualEntity | null;
    /** The same entities as VirtualEntity.all: this client holds only the streamed-in ones. */
    static readonly streamedIn: VirtualEntity[];
    /** Always 255: a virtual entity has no GTA entity, so there is no alpha to read. */
    readonly alpha: number;
    /** Resolves false without doing anything: a virtual entity has no GTA entity (scriptID 0). */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Always true: a virtual entity has no GTA entity whose collision could change. */
    readonly collision: boolean;
    /** Removes the key from this client's own metadata of the entity and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Removes the key from this client's copy of its stream-synced metadata, without an event. A client cannot change the server's data: nothing is sent, and the key comes back when the server sets it again. */
    deleteStreamSyncedMetaData(key: string): void;
    /** Removes the key from this client's copy of its synced metadata, without an event. A client cannot change the server's data: nothing is sent, and the key comes back when the server sets it again. */
    deleteSyncedMetaData(key: string): void;
    /** Logs a warning immediately and returns nothing. Only the server can remove this entity. */
    destroy(): void;
    /** Resolves false without doing anything: a virtual entity has no GTA entity (scriptID 0). */
    detach(): Promise<boolean>;
    /** Its dimension, as the server sent it. Assigning keeps a dimension for this client's scripts (a number is truncated to an integer, anything else is 0): it reads back until the server changes the entity's dimension or the entity leaves; what GTA shows here and what the server streams stay by the server's dimension. */
    get dimension(): number;
    set dimension(value: number);
    /** The same as valid. */
    exists(): boolean;
    /** Resolves whether this client still knows the virtual entity (it is in the server's latest snapshot); a virtual entity never has a GTA handle to ask about. */
    existsAsync(): Promise<boolean>;
    /** Resolves false without doing anything: a virtual entity has no GTA entity (scriptID 0). */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Always false: a virtual entity has no GTA entity to freeze. */
    readonly frozen: boolean;
    /** The value setMeta stored under the key on this client, undefined for none; this own metadata is dropped when the entity streams out. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K, unknown>;
    /** The keys of its own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Resolves 0: a virtual entity has no GTA entity and no speed. */
    getSpeedAsync(): Promise<number>;
    /** The stream-synced value the server set under the key, server objects in it as this client's; undefined for none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVirtualEntityStreamSyncedMeta, K, unknown>;
    /** The same as getStreamSyncedMeta. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVirtualEntityStreamSyncedMeta, K, unknown>;
    /** The keys of the stream-synced metadata; getStreamSyncedMetaKeys returns the same. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The same as getStreamSyncedMetaDataKeys. */
    getStreamSyncedMetaKeys(): string[];
    /** The synced value the server set under the key, server objects in it as this client's; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K, unknown>;
    /** The same as getSyncedMeta. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K, unknown>;
    /** The keys of the synced metadata the server set. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** The same as getSyncedMeta: the synced value of the key, undefined for none. */
    getVariable(key: string): unknown;
    /** Its group; null when this client does not know it. */
    readonly group: VirtualEntityGroup | null;
    /** The id of its group, 0 for none. */
    readonly groupId: number;
    /** Whether its own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether the stream-synced metadata holds the key. */
    hasStreamSyncedMeta(key: string): boolean;
    /** The same as hasStreamSyncedMeta. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether the server set the key in the synced metadata. */
    hasSyncedMeta(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasSyncedMetaData(key: string): boolean;
    /** The same as hasSyncedMeta. */
    hasVariable(key: string): boolean;
    /** rot.z as the server sent it. */
    readonly heading: number;
    /** Its server id. */
    readonly id: number;
    /** Always false: a virtual entity has no GTA entity, so no health. */
    readonly isDead: boolean;
    /** Resolves false: a virtual entity cannot die. */
    isDeadAsync(): Promise<boolean>;
    /** Always true: virtual entities are the server's. */
    readonly isRemote: true;
    /** Always false: a virtual entity has no GTA entity. */
    readonly isSpawned: boolean;
    /** True while the newest snapshot lists it, which holds only streamed-in virtual entities; a kept object turns false once it streams out. */
    readonly isStreamedIn: boolean;
    /** A new plain object of its own metadata (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomBaseObjectMeta, unknown>;
    /** Always 0: a virtual entity has no GTA entity, so no model. */
    readonly nativeModel: number;
    /** Its position by the newest snapshot; a kept object moves with it. */
    readonly pos: Vector3;
    /** Its server id, as id. */
    readonly remoteId: number;
    /** Its server id, as id. */
    readonly remoteID: number;
    /** Resolves false without doing anything: a virtual entity has no GTA entity (scriptID 0). */
    resetAlpha(): Promise<boolean>;
    /** Its rotation by the newest snapshot; a kept object follows it. */
    readonly rot: Vector3;
    /** Always 0: a virtual entity has no GTA entity. */
    readonly scriptID: number;
    /** Resolves false without doing anything: a virtual entity has no GTA entity (scriptID 0). */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Resolves false without doing anything: a virtual entity has no GTA entity (scriptID 0). */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Stores the value under the key in this client's own metadata of the entity and fires metaChange (entity, key, value, old value); an object sets each of its entries. Dropped when the entity streams out. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K, unknown>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta, unknown>): void;
    /** Resolves false without doing anything: a virtual entity has no GTA entity to move (scriptID 0), and its position is the server's. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Resolves false without doing anything: a virtual entity has no GTA entity to turn (scriptID 0), and its rotation is the server's. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Writes the value into this client's copy only, without an event. A client cannot change the server's data: nothing is sent, and the server's next value for the key replaces it. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomVirtualEntityStreamSyncedMeta, K, unknown>): void;
    /** Resolves false without doing anything: a virtual entity has no GTA entity (scriptID 0). */
    setVisible(visible: boolean): Promise<boolean>;
    /** Always 0: a virtual entity has no GTA entity whose speed could be read. */
    readonly speed: number;
    /** The same as isStreamedIn. */
    readonly streamed: boolean;
    /** Its own streaming distance when the server set one, else its group's maxStreamingDistance (400 when the group is unknown). */
    readonly streamingDistance: number;
    /** A new plain object of its stream-synced metadata on each read. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomVirtualEntityStreamSyncedMeta, unknown>;
    /** BaseObjectType.VirtualEntity (20). */
    readonly type: 20;
    /** Whether this client still has it: the newest snapshot lists it, which holds only streamed-in virtual entities; a kept object turns false once it streams out, and true again when it streams back in. */
    readonly valid: boolean;
    /** The server's visible flag of it, true by default. Assigning keeps a value for this client's scripts: a virtual entity has nothing in GTA to show or hide, so the value reads back until the server changes its flag or the entity leaves. */
    get visible(): boolean;
    set visible(value: boolean);
}

export class VirtualEntityGroup {
    /** No instances of its own: the server makes the groups, and this client gets them with get and all; new throws a TypeError. */
    private constructor();
    /** The groups of virtual entities this client was sent in this session; a new array on each read, the same object for a group on every read. */
    static readonly all: VirtualEntityGroup[];
    /** The grid cell of a point as "cx:cy": x and y divided by cellSize (at least 1, 100 by default) and floored. A helper that touches no group. */
    static cellKey(x: number, y: number, cellSize?: number): string;
    /** The group with this id, the same object on every call while the group is there; null when this client does not know it. */
    static get(id: number): VirtualEntityGroup | null;
    /** The same as VirtualEntityGroup.get. */
    static getByID(id: number): VirtualEntityGroup | null;
    /** The same as VirtualEntityGroup.get: every group is the server's. */
    static getByRemoteID(id: number): VirtualEntityGroup | null;
    /** Removes the key and fires metaChange with undefined; nothing for a key not set. */
    deleteMeta(key: string): void;
    /** Does nothing: the server made the group, and only the server removes it. */
    destroy(): void;
    /** A copy of this client's own value under the key, as on every BaseObject; undefined when none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K>;
    /** The keys this client set, a new array. */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Reads a value set by the server on this group. Missing keys return `undefined`. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The same as `getSyncedMeta`. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** Lists the keys received from the server for this group, or `[]` if there are none. */
    getSyncedMetaKeys(): string[];
    /** Whether this client set a value under the key. */
    hasMeta(key: string): boolean;
    /** Returns `true` when the group has this key and `false` once the server removes it. */
    hasSyncedMeta(key: string): boolean;
    /** The same as `hasSyncedMeta`. */
    hasSyncedMetaData(key: string): boolean;
    /** The group id. */
    readonly id: number;
    /** How many of its entities the server streams to a player at most, 128 by default. */
    readonly maxEntitiesInStream: number;
    /** Its streaming distance in metres, 400 by default. */
    readonly maxStreamingDistance: number;
    /** Copies of this client's values by key, a new object. */
    readonly metaData: CustomMetaValues<ICustomBaseObjectMeta>;
    /** Keeps a copy of the value under the key on this client only and fires metaChange; an object alone sets each of its keys. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta>): void;
    /** Its entities streamed in to this client now. */
    readonly streamedIn: VirtualEntity[];
    /** Always 21 (BaseObjectType.VirtualEntityGroup). */
    readonly type: number;
    /** Whether the server still has the group for this client: false once a snapshot no longer lists it or the session ends. */
    readonly valid: boolean;
}

export const Voice: {
    /** Virtual key code of the push-to-talk key, from the client's settings (78, the N key, until the first update). */
    readonly activationKey: number;
    /** Voice-activation sensitivity 0..100 (higher triggers more easily), 37 by default; assigning is clamped and truncated. */
    activationLevel: number;
    /** ID of the channel selected for transmission, or 0 if none. Among channels you belong to and are not muted in, the highest priority wins. Ties favour a non-positional channel, then the lowest ID. Use `isPlayerTalking` to check for speech. */
    readonly activeChannel: number;
    /** Voice activation: while true the microphone transmits when it is loud enough instead of on push-to-talk. */
    activityInputEnabled: boolean;
    /** Unmutes every player muted with mutePlayer. */
    clearLocallyMuted(): void;
    /** The microphones Windows reports, as frozen {name, uuid}: uuid is the endpoint id for inputDevice, null for the default one. */
    getAvailableInputDevices(): IInputDevice[];
    /** The voice channel with this id, the active one when omitted; null for none. */
    getChannel(channelId?: number): VoiceChannel | null;
    /** The players of that channel this client knows, the active channel's when omitted; [] for none. */
    getPlayersInChannel(channelId?: number): Player[];
    /** The microphone in use by its endpoint id (a uuid of getAvailableInputDevices); null for the system default, which assigning null selects. */
    inputDevice: string | null;
    /** The same as muteInput, read-only. */
    readonly inputMuted: boolean;
    /** Whether mutePlayer muted that player on this client; a change shows after the next update from the game. */
    isPlayerLocallyMuted(player: { id: number } | number): boolean;
    /** Whether the server muted that player in the active voice channel; false without one. */
    isPlayerMuted(player: { id: number } | number): boolean;
    /** Whether voice from that player arrived within the last 450 ms; for the local player, whether its microphone transmits. */
    isPlayerTalking(player: { id: number } | number): boolean;
    /** While true the microphone sends nothing. */
    muteInput: boolean;
    /** Stops playing that player's voice on this client until unmutePlayer or until the player leaves the server; others still hear them. A player or an id; 0 is ignored. */
    mutePlayer(player: { id: number } | number): void;
    /** Noise suppression of the microphone, from the client's settings until assigned. */
    noiseSuppressionEnabled: boolean;
    /** Whether the push-to-talk key is held now. */
    readonly pushToTalk: boolean;
    /** true makes the microphone transmit continuously, as if push-to-talk were held, while the player is in a voice channel and input is not muted; false returns to push-to-talk or voice activation. */
    toggleInput(enabled: boolean): void;
    /** Plays that player's voice again after mutePlayer. A player or an id; 0 is ignored. */
    unmutePlayer(player: { id: number } | number): void;
    /** False after varion.toggleVoiceControls(false): push-to-talk and voice activation then send nothing (toggleInput still does). */
    readonly voiceControlsEnabled: boolean;
    /** Volume of other players' voices, 0..2 (clamped; a non-number counts as 0), starting from the client's settings; 0 reads back as 0. */
    volume: number;
};

export class VoiceChannel {
    /** Obtained from `VoiceChannel.getByID(id)` or `varion.Voice.getChannel(channelId)`: this client's view of a server voice channel (members, `spatial`, `maxDistance`, `volume`); channels are created on the server. */
    private constructor();
    /** The voice channel with this id; null when this client has no such channel. */
    static getByID(id: number): VoiceChannel | null;
    /** The channel's audio filter, null for none. */
    readonly filter: AudioFilter | null;
    /** The members this client knows, as Player objects. */
    getPlayers(): Player[];
    /** Whether `Voice.activeChannel` selects this channel for transmission. To check for speech, use `isPlayerTalking`. */
    isActive(): boolean;
    /** Hearing distance in metres of a spatial channel: voices fade to silence there. 50 by default (0 reads as 50). */
    readonly maxDistance: number;
    /** Ids of its members now; a new array on each read. */
    readonly members: number[];
    /** Ids of the members the server has muted in it now; a new array on each read. */
    readonly muted: number[];
    /** Whether voices in it fade with distance, up to maxDistance. */
    readonly spatial: boolean;
    /** 1 unless assigned: this client's volume of the channel (0..2, clamped), multiplied into every voice heard through it with the player's volume and Voice.volume; kept by channel id until the session ends. */
    volume: number;
}

export const VoiceConnectionState: {
    readonly Connected: 2;
    readonly Connecting: 1;
    readonly Disconnected: 0;
};

export const WatermarkPosition: {
    readonly BottomCenter: 4;
    readonly BottomRight: 0;
    readonly TopCenter: 3;
    readonly TopLeft: 2;
    readonly TopRight: 1;
};

export class WeaponData {
    private constructor();
    /** Every weapon hash of GTA’s weapon info list, DLC weapons too (hashes, not objects); [] outside the game. */
    static readonly allHashes: readonly number[];
    /** The data of a weapon kind (its CWeaponInfo in GTA, every ped’s weapon of that kind), one object per kind; throws for a hash GTA has no weapon info of, or outside the game. */
    static getForHash(weaponHash: number | string): WeaponData;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    accuracySpread: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    animReloadRate: number;
    /** Read from the weapon kind’s CWeaponInfo in GTA’s memory; read-only. */
    readonly clipSize: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    damage: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    headshotDamageModifier: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    lockOnRange: number;
    /** Read from the weapon kind’s CWeaponInfo in GTA’s memory; read-only. */
    readonly modelHash: number;
    /** Read from the weapon kind’s CWeaponInfo in GTA’s memory; read-only. */
    readonly nameHash: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    playerDamageModifier: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    range: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    recoilAccuracyMax: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    recoilAccuracyToAllowHeadshotPlayer: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    recoilRecoveryRate: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    recoilShakeAmplitude: number;
    /** Read from the weapon kind’s CWeaponInfo in GTA’s memory; read-only. */
    readonly timeBetweenShots: number;
    /** The weapon kind’s CWeaponInfo field in GTA’s memory (every ped’s weapon of that kind); a write is remembered and GTA’s value put back when the session ends. A write GTA’s memory refused is logged. */
    vehicleReloadTime: number;
}

export class WeaponObject {
    /** Creates a weapon object only for this client, a LocalObject, with GTA's natives: it loads the weapon's model (REQUEST_WEAPON_ASSET, up to 10 s) and makes it at `pos` (CREATE_WEAPON_OBJECT) turned by `rot` in radians. `weapon` is a weapon hash or name; `ammoCount` 100 and `scale` 1 by default. `model` is kept as model, GTA makes the weapon's own; `createDefaultComponents` is not applied. Not frozen; with `useStreaming` it exists only within `streamingDistance` metres (300 by default) of the local player. GTA's object appears asynchronously (`waitForSpawn()`, `scriptID`, gameEntityCreate). */
    constructor(weapon: number | string, pos: Vector3Like, rot?: Vector3Like, model?: number | string, ammoCount?: number, createDefaultComponents?: boolean, scale?: number, useStreaming?: boolean, streamingDistance?: number);
    /** Every WeaponObject not destroyed, of every resource; a new array on each read. They are in LocalObject.all too. */
    static readonly all: WeaponObject[];
    /** The same as LocalObject.allWorld: the objects GTA placed itself. */
    static readonly allWorld: readonly LocalObject[];
    /** How many weapon objects WeaponObject.all holds. */
    static readonly count: number;
    /** The WeaponObject not destroyed with this id, given as its negative id or as the number without the sign; null for none or for a LocalObject that is no weapon object. */
    static getByID(id: number): WeaponObject | null;
    /** Always null. A local entity has no server ID. Use `WeaponObject.getByID(id)`. */
    static getByRemoteID(remoteId: number): null;
    /** The WeaponObject not destroyed whose GTA handle this is; null for 0 or below and for none. */
    static getByScriptID(scriptID: number): WeaponObject | null;
    /** Activates physics of its GTA object on this client (ACTIVATE_PHYSICS), at once or once it is created. */
    activatePhysics(): void;
    /** Its alpha 0–255, 255 at creation; assigning truncates and clamps the number (a non-number counts as 0) and applies it in this client's GTA (SET_ENTITY_ALPHA), at once or when it is created. It stays when frozen, collision or visible change; a hidden object is drawn with 0. */
    alpha: number;
    /** Attaches locally to a bone of an entity or GTA handle. Rotation uses radians. `useSoftPinning`, `collision` and `fixedRot` default to false. Resolves false if either entity is missing or GTA rejects the attachment. */
    attachTo(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** The same as attachTo: attaches its GTA entity to a bone of another entity (an object with scriptID, or a GTA handle) on this client with ATTACH_ENTITY_TO_ENTITY, the rotation in radians (GTA gets degrees); resolves false when either has no GTA entity here. */
    attachToEntity(entity: { scriptID: number } | number, bone?: number, offset?: Partial<Vector3Like>, rotation?: Partial<Vector3Like>, useSoftPinning?: boolean, collision?: boolean, fixedRot?: boolean): Promise<boolean>;
    /** Its own collision setting, true at creation; assigning applies it in this client's GTA (SET_ENTITY_COLLISION), at once or when it is created. setCollision does not change it. */
    collision: boolean;
    /** Removes the key from its own data (setMeta) and fires metaChange with the value undefined; nothing happens when the key is not there. */
    deleteMeta(key: string): void;
    /** Rejects pending `waitForSpawn` calls. For spawned entities, `gameEntityDestroy` precedes `baseObjectRemove`. Repeated calls throw. Only `id` and `valid` remain readable. Resource stop removes local objects automatically. */
    destroy(): void;
    /** Detaches its GTA entity on this client (DETACH_ENTITY with collision; dynamic only when dynamic is true); resolves false when it has no GTA entity here or GTA refused. */
    detach(dynamic?: boolean): Promise<boolean>;
    /** Its dimension, 0 by default; it exists in GTA only while the local player's dimension sees it: the same one, every one at -2147483648, and 0 also from a negative dimension. Assigning a finite number (anything else sets 0) creates or deletes its GTA entity at once to match. */
    dimension: number;
    /** Whether it was made dynamic (the constructor's dynamic flag), applied with SET_ENTITY_DYNAMIC when its GTA object is created. */
    readonly dynamic: boolean;
    /** The same as valid: true until destroy(), whether its GTA entity exists or not. */
    exists(): boolean;
    /** Asks GTA whether its handle exists (DOES_ENTITY_EXIST): false at once when it has no GTA entity here, null when the game did not answer within 150 ms. */
    existsAsync(): Promise<boolean | null>;
    /** Sets frozen (the same as assigning it) and, when it has a GTA entity, freezes (true) or releases it on this client with FREEZE_ENTITY_POSITION; resolves true once GTA ran it, false without a GTA entity yet (frozen applies at its creation) or when GTA refused. */
    freezePosition(frozen: boolean): Promise<boolean>;
    /** Its own frozen setting, false at creation as GTA makes it (one that is not dynamic stays put); assigning applies it in this client's GTA (FREEZE_ENTITY_POSITION), at once or when it is created. freezePosition does not change it. */
    frozen: boolean;
    /** The tint setComponentTintIndex gave the component; 0 for none. */
    getComponentTintIndex(componentType: number | string): number;
    /** The value setMeta stored under the key on it, a copy; undefined for none. Its own data on this client, kept until destroy(). */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of its own data (setMeta). */
    getMetaDataKeys(): string[];
    /** The same as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Its speed in m/s asked of GTA (GET_ENTITY_SPEED); null when it has no GTA entity yet or the game did not answer within 150 ms. */
    getSpeedAsync(): Promise<number | null>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaDataKeys(): string[];
    /** An empty array: the server syncs no data to an entity this client made. */
    getStreamSyncedMetaKeys(): string[];
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** undefined: the server syncs no data to an entity this client made. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** An empty array: the server syncs no data to an entity this client made. */
    getSyncedMetaKeys(): string[];
    /** Network timestamps in ms. Remote entities report the last received record and full state. Owned entities report sends, acknowledgements and component updates by property. Without a network object, `active` is false and timestamps are zero. */
    getSyncInfo(): { active: boolean; receivedTick: number; fullyReceivedTick: number; sendTick: number; ackedSendTick: number; propertyCount: number; componentCount: number; propertyUpdateTicks: number[][] };
    /** Always undefined: a local entity is this client's own and has no synced data. */
    getVariable(key: string): undefined;
    /** Puts a component (hash or name) on the weapon (GIVE_WEAPON_COMPONENT_TO_WEAPON_OBJECT), at once or when the object is made. */
    giveComponent(componentType: number | string): void;
    /** Whether gravity acts on it, true by default; assigning applies it in this client's GTA (SET_ENTITY_HAS_GRAVITY), at once or when it is created. */
    hasGravity: boolean;
    /** Whether its own data (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMeta(key: string): boolean;
    /** false: the server syncs no data to an entity this client made. */
    hasSyncedMetaData(key: string): boolean;
    /** Always false: a local entity is this client's own and has no synced data. */
    hasVariable(key: string): boolean;
    /** Its negative id (-1, -2 ...), unique among this client's local entities; its class's getByID finds it. */
    readonly id: number;
    /** The same as collision. */
    readonly isCollisionEnabled: boolean;
    /** Asks GTA whether it is dead (IS_ENTITY_DEAD); null when it has no GTA entity yet or the game did not answer within 150 ms. */
    isDeadAsync(): Promise<boolean | null>;
    /** Always false: this client made it. */
    readonly isRemote: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isSpawned: boolean;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly isStreamedIn: boolean;
    /** True: it is a WeaponObject. */
    readonly isWeaponObject: boolean;
    /** True on an object GTA placed itself, as Utils.getClosestWorldObject gives it; false on one a script made. */
    readonly isWorldObject: boolean;
    /** Its LOD distance, 100 by default; assigning truncates and clamps to 0–65535 (a non-number counts as 0) and applies it in this client's GTA (SET_ENTITY_LOD_DIST), at once or when it is created. */
    lodDistance: number;
    /** A new plain object of its own data (setMeta) on each read. */
    readonly metaData: CustomMetaValues<ICustomEntityMeta>;
    /** The model given to the constructor (0 when none was); GTA makes the weapon's own model. Assigning one deletes its GTA object (gameEntityDestroy) and makes it again. */
    get model(): number;
    set model(value: string | number);
    /** null: a local entity has no network owner. */
    readonly netOwner: null;
    /** Places its GTA object on the ground on this client (PLACE_OBJECT_ON_GROUND_PROPERLY), at once or once it is created; the pos property does not change. */
    placeOnGroundProperly(): void;
    /** Copy of the current or last known position. Assign individual components to move the entity locally. This rechecks streaming and can create or remove the GTA entity. */
    get pos(): Vector3Like;
    set pos(value: Partial<Vector3Like>);
    /** The same as frozen; assigning sets frozen. */
    positionFrozen: boolean;
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteId: 0;
    /** A local entity has no server ID. This field is 0. Use `id` for local lookups. */
    readonly remoteID: 0;
    /** Takes a component off the weapon (REMOVE_WEAPON_COMPONENT_FROM_WEAPON_OBJECT); one given before the object is made is not put on. */
    removeComponent(componentType: number | string): void;
    /** Sets alpha to 255. */
    resetAlpha(): void;
    /** Its rotation in radians (z is the heading), a copy on each read: as its GTA entity is turned now (GET_ENTITY_ROTATION), the last known while it has none. Assigning sets the given components and turns its GTA entity on this client. */
    get rot(): Vector3Like;
    set rot(value: Partial<Vector3Like>);
    /** The size this game draws it at, 1 for GTA's own. Assigning sizes its GTA object around its origin: 0.1 to 10, else a RangeError; while it has no GTA object nothing is sized and a warning is logged. Only the drawing changes: natives and scripts read its position and matrix as at size 1. */
    scale: number;
    /** Its GTA handle on this client; 0 until it is created, while it is out of streaming range or in another dimension, and after destroy(). */
    readonly scriptID: number;
    /** Sets alpha (0–255, a whole number; the same as assigning it) and, when it has a GTA entity, applies it with SET_ENTITY_ALPHA (skin as given); resolves true once GTA ran it, false without a GTA entity yet (alpha applies at its creation) or when GTA refused. */
    setAlpha(alpha: number, skin?: boolean): Promise<boolean>;
    /** Stores collision for spawning and applies it to the current GTA entity. `keepPhysics` defaults to true. Resolves false if the entity is missing or GTA rejects the change. */
    setCollision(enabled: boolean, keepPhysics?: boolean): Promise<boolean>;
    /** Sets the tint of a component (hash or name) of the weapon (SET_WEAPON_OBJECT_COMPONENT_TINT_INDEX), at once or when the object is made. */
    setComponentTintIndex(componentType: number | string, tintIndex: number): void;
    /** Stores a copy of the value under the key on it and fires metaChange; an object given alone sets each of its entries. Its own data on this client, kept until destroy(). */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Sets pos (the same as assigning it, so streaming and a re-creation use the new place) and, when it has a GTA entity, moves it on this client with SET_ENTITY_COORDS; resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setPos(x: number, y: number, z: number): Promise<boolean>;
    /** Sets rot (the same as assigning it, so a re-creation keeps it) and, when it has a GTA entity, turns it on this client with SET_ENTITY_ROTATION (radians; GTA gets degrees); resolves true once GTA ran it, false without a GTA entity yet or when GTA refused. */
    setRot(x: number, y: number, z: number): Promise<boolean>;
    /** Sets visible (the same as assigning it) and, when it has a GTA entity, shows or hides it with SET_ENTITY_VISIBLE; resolves true once GTA ran it, false without a GTA entity yet (visible applies at its creation) or when GTA refused. */
    setVisible(visible: boolean): Promise<boolean>;
    /** Whether it has a GTA entity on this client now (scriptID is not 0). */
    readonly streamed: boolean;
    /** The distance in metres within which it exists in GTA while useStreaming is true; given to the constructor, 300 by default, at least 1. */
    readonly streamingDistance: number;
    /** An empty object: the server syncs no data to an entity this client made. */
    readonly streamSyncedMetaData: CustomMetaValues<ICustomEntityStreamSyncedMeta>;
    /** Its texture variation (tint index), 0 by default; assigning truncates (a negative or non-number counts as 0) and applies it in this client's GTA (SET_OBJECT_TINT_INDEX), at once or when it is created. */
    textureVariation: number;
    /** The weapon tint, 0 at creation; assigning truncates it (below 0 counts as 0) and applies it in this client's GTA (SET_WEAPON_OBJECT_TINT_INDEX), at once or when the object is made. */
    tintIndex: number;
    /** Sets collision to toggle. toggleCollision(toggle, keepPhysics) also sets SET_ENTITY_COLLISION's keepPhysics; until a script gives it, keepPhysics follows collision. */
    toggleCollision(toggle: boolean, keepPhysics?: boolean): void;
    /** Always 19 (BaseObjectType.LocalObject), as every LocalObject. */
    readonly type: number;
    /** Given to the constructor: true makes it exist in GTA only within streamingDistance of the local player (checked whenever the local player's state changes); false, while the local player is in its dimension. */
    readonly useStreaming: boolean;
    /** True until destroy(). */
    readonly valid: boolean;
    /** Its own visibility, true at creation; assigning shows or hides its GTA entity on this client, at once or when it is created (hiding also sets its alpha to 0, showing to 255). setVisible does not change it. */
    visible: boolean;
    /** Resolves once GTA has made the weapon object (at once when it has). Rejects when it is destroyed, when making it failed (the weapon's model did not load in 10 s, or CREATE_WEAPON_OBJECT gave no handle) and after timeout ms (2000 by default). */
    waitForSpawn(timeout?: number): Promise<void>;
}

export class WebSocketClient {
    constructor(url: string);
    /** Every WebSocketClient not yet destroyed, of every resource. */
    static readonly all: WebSocketClient[];
    /** The number of WebSocketClient.all. */
    static readonly count: number;
    /** The socket with this id; null when there is none or it was destroyed. */
    static getByID(id: number): WebSocketClient | null;
    /** Always null: a WebSocketClient is this client's own and has no remote id. getByID finds one by its id. */
    static getByRemoteID(remoteId: number): null;
    /** Adds a subprotocol to offer at the next start(); a duplicate is ignored. Throws a TypeError for an empty one and an Error unless the socket is closed (readyState 3). */
    addSubProtocol(protocol: string): void;
    /** When true, a connection that closes or fails to open without stop() is started again after 1 s; default false. */
    autoReconnect: boolean;
    /** stop(), then removes the socket: valid turns false, its listeners go and baseObjectRemove fires; later calls do nothing. A resource's sockets are destroyed when it stops. */
    destroy(): void;
    /** The listeners of that event, or of every event when no name is given. */
    getEventListeners<E extends string | null = null>(eventName?: E): Array<ListenerFor<WebSocketEventHandlers, E>>;
    /** A copy of the subprotocols added. */
    getSubProtocols(): string[];
    /** Its id for WebSocketClient.getByID, unique on this client. */
    readonly id: number;
    /** Removes the listener from that event, every registration of it this resource made; with no listener, every listener this resource added for the event. */
    off<E extends string>(eventName: E, callback?: ListenerFor<WebSocketEventHandlers, E>): void;
    /** Adds a listener: open, message (text; binary frames are decoded as UTF-8), error (message) or close (code, reason). Adding the same function again does nothing; the handle's destroy() removes it. */
    on<E extends string>(eventName: E, callback: ListenerFor<WebSocketEventHandlers, E>): VarionEventHandle;
    /** Like on, for the next such event only. */
    once<E extends string>(eventName: E, callback: ListenerFor<WebSocketEventHandlers, E>): VarionEventHandle;
    /** Stored only, true by default: the client's socket transports do not choose compression, and false only causes a warning at start(). */
    perMessageDeflate: boolean;
    /** Seconds between the heartbeats of an idle connection, read at start(); 0 by default, which leaves the transport's own (30 s in the game). In the game the client's transport sends them, at least every 15 s (a shorter interval is sent as 15 s, with a warning); a browser's WebSocket cannot, and a value above 0 there only causes a warning at start(). */
    pingInterval: number;
    /** 0 connecting, 1 open, 2 closing, 3 closed (WebSocketReadyState); 3 before start() and from stop() on. */
    readonly readyState: number;
    /** Sends a text or binary message; true when it was handed to the open socket, false when the socket is not open, refused it, or the message is over 4 MiB (UTF-8 bytes for text), which the client would drop. */
    send(message: string | ArrayBuffer | ArrayBufferView): boolean;
    /** Adds a header (both as text) to the handshake of this socket's next connections. In the game the client sends it, leaving out a header that would break the request (a name with a colon, space or line break or over 256 characters, a value with a line break or over 8192 characters) and the handshake's own (Host, Upgrade, Connection, Content-Length). Origin, Sec-* and Proxy-* are refused with an error in the log: a script cannot set them in a browser either. A browser's WebSocket cannot send headers: there start() warns once. Throws a TypeError for an empty name. */
    setExtraHeader(header: string, value: string): void;
    /** Opens the connection to url, doing nothing while it is connecting or open; at most 8 sockets are open on the client at once. Throws an Error once destroyed and a TypeError for a URL that is not ws:// or wss://; a refused open fires error, then close with code 1006 and the reason. An address of the player's own PC or home network is refused that way too, unless the game server itself is there; behind a proxy, which looks names up itself, that covers addresses and localhost. */
    start(): void;
    /** Closes the connection (code 1000, "client stop") and turns auto-reconnect off until the next start(); readyState is 3 at once and no open, message or error follows, but close still fires with the closing handshake's code and reason unless start() comes first. */
    stop(): void;
    /** The URL given. Assigning another closes the connection and, if it was started, opens the new one (start() then throws for a URL that is not ws:// or wss://). */
    url: string;
    /** True until destroy(). */
    readonly valid: boolean;
}

export const WebSocketReadyState: {
    readonly Closed: 3;
    readonly CLOSED: 3;
    readonly Closing: 2;
    readonly CLOSING: 2;
    readonly Connecting: 0;
    readonly CONNECTING: 0;
    readonly Open: 1;
    readonly OPEN: 1;
};

export class WebView {
    /** Opens an allowed HTTP(S) URL or `http://resource/<path>`. Starts full screen without focus unless positioned or mapped to a model texture. For other placement options use `WebView.create`. */
    constructor(url: string, isOverlay?: boolean, pos?: Vector2Like, size?: Vector2Like);
    constructor(url: string, pos: Vector2Like, size?: Vector2Like);
    constructor(url: string, modelHash: number, targetTexture: string);
    /** Every WebView not yet destroyed, of every resource. */
    static readonly all: WebView[];
    /** The number of WebView.all. */
    static readonly count: number;
    /** Creates a screen, world or texture view without taking focus. See `WebViewOptions` for placement. Throws for invalid options, a blocked URL, a missing texture name or a full world/headless pool. */
    static create(options: WebViewOptions): WebView;
    /** The view with this id; null when there is none or it was destroyed. */
    static getByID(id: number): WebView | null;
    /** Whether the last page frame reached the screen through the GPU, as a texture the web engine shares with GTA (true), rather than copied through the CPU (false); false until a page is drawn. */
    static readonly gpuAccelerationActive: boolean;
    /** The same as gpuAccelerationActive. */
    static readonly isGpuAccelerationActive: boolean;
    /** Plays the page's sound through this AudioOutput; once it has had one, the page is heard only through its outputs. A destroyed view or output, or one already added, is ignored. */
    addOutput(output: AudioOutput): void;
    /** Follows an entity or script handle. Offsets are metres along its right, forward and up axes. Screen views keep their pixel size. World views face the camera unless `faceCamera` is false. Model texture views throw. A missing handle logs a warning. */
    attachTo(target: number | { scriptID: number }, offset?: Vector3Like, options?: { faceCamera?: boolean }): void;
    /** Removes the key from this view's own metadata (setMeta). */
    deleteMeta(key: string): void;
    /** Closes the page and removes the view: its handlers and outputs go and webViewDestroyed fires with its id. The game controls follow: off while another visible view has focus or a script turned them off. */
    destroy(): void;
    /** Undoes attachTo: a view on the screen goes back to its pos and size, a view in the world stays where it is. */
    detach(): void;
    /** Sends an event to the page: onClient(name, handler) of src/ui/net.ts gets it there. A page without that file gets it in the function it sets as window.varion.trigger, or with alt.on(name, handler). The event does not come back to this WebView. A message of up to 4 MB arrives whole; a larger one throws. */
    emit(eventName: string, ...args: unknown[]): void;
    /** The same as emit; there is no separate raw encoding. */
    emitRaw(eventName: string, ...args: unknown[]): void;
    /** Runs the code in the page; empty code is ignored. Code sent before the page exists waits for it. */
    execJS(code: string): void;
    /** Gives this view keyboard focus (focused becomes true): other views lose it and game controls go off while it is visible. On a hidden view it only marks it focused. */
    focus(): void;
    /** Whether the view has keyboard focus; a focused visible view takes keyboard and mouse from GTA. Assigning true takes focus from any other view and false gives it up (loading unfocusedUrl if one is set); game controls follow, off while a visible view has focus. */
    focused: boolean;
    /** The handlers of that page event, or, without a name, an object mapping each event name to its handlers. */
    getEventListeners(eventName: string): Array<(...args: any[]) => void>;
    getEventListeners(): Record<string, Array<(...args: any[]) => void>>;
    /** The value setMeta stored under the key; undefined when there is none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomWebViewMeta, K>;
    /** A copy of the outputs addOutput added; a destroyed output leaves the list. */
    getOutputs(): AudioOutput[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Its id, 1000 or more, unique on this client and fixed. */
    readonly id: number;
    /** The same as focused. */
    readonly isFocused: boolean;
    /** True once the page fired its load event; false again after reload(), a url change or a load error. */
    readonly isLoaded: boolean;
    /** True from creation, reload() or a new url until the page loads or fails to load, whether the view is shown or hidden (a hidden view loads its page too); false once destroyed. */
    readonly isLoading: boolean;
    /** Whether the view was made as an overlay: new WebView(url, true) or WebView.create({ overlay: true }); false otherwise. It cannot be assigned and attachTo or detach leave it as it is. Every view is drawn on the same layer here (there is no separate GUI stage); where it is drawn follows attachTo and detach only. */
    readonly isOverlay: boolean;
    /** As isLoaded: true once the page fired its load event, false again after reload(), a url change or a load error. */
    readonly isReady: boolean;
    /** False when the view is destroyed or hidden; for an attached view, whether its entity is streamed in; any other visible view is on the screen, so true. */
    readonly isStreamedIn: boolean;
    /** The same as visible, and assigning it does the same: shows or hides the view without giving it focus. */
    isVisible: boolean;
    /** Removes the handler from that page event: every registration of it this resource made with on or once. */
    off(eventName: string, handler: (...args: any[]) => void): void;
    /** Events the page sends with emitClient(name, ...) of src/ui/net.ts, or with window.varion.emit(name, ...) in a page without that file. Arguments come as JSON.stringify writes them: numbers with every digit, NaN and Infinity as null, a Date as its ISO text. One event carries up to 4 MB; a larger one, or data that JSON cannot hold (an object inside itself), throws an error in the page. */
    on(eventName: string, handler: (...args: any[]) => void): VarionEventHandle;
    /** Like on, for the next event of that name the page sends; then the handler is removed. */
    once(eventName: string, handler: (...args: any[]) => void): VarionEventHandle;
    /** How solid the view is drawn over the game, 0..1, 1 by default; an assigned value is clamped, a non-number gives 1. */
    opacity: number;
    /** Opens the page's developer tools in a separate window. */
    openDevTools(): void;
    /** Pointer position in page pixels. Returns `null` unless the pointer hits the front of an interactive world view within 10 m. */
    readonly pointer: { x: number; y: number } | null;
    /** The top-left corner in screen pixels: (0, 0) by default, whole numbers (a fraction is cut, a non-number is 0). Reading gives a new Vector2; assigning moves the view. An attached view is placed by its entity instead. */
    pos: Vector2;
    /** Loads the page again, bypassing the cache when ignoreCache is true; isLoaded and isReady are false until it loads. */
    reload(ignoreCache?: boolean): void;
    /** Stops playing the page's sound through this output; a page left without outputs is silent. */
    removeOutput(output: AudioOutput): void;
    /** Sends a key down (the default) or up to the page, as a virtual key code or varion.KeyCode name. It is dropped while the view is hidden, another view has focus or the web engine is not ready; an unknown name sends nothing. */
    sendKey(key: number | string, down?: boolean): void;
    /** Sets a cookie for the given URL or this page. Pass a cookie string or an object with `name` and `value`. The default path is `/`. `expires` uses Unix seconds. In strings, `Max-Age` overrides `Expires`. */
    setCookie(cookie: string | { name?: string; value?: string; raw?: string; url?: string; domain?: string; path?: string; secure?: boolean; httpOnly?: boolean; expires?: number; sameSite?: string; priority?: string }): void;
    /** Adds a header to the page's later requests: the page is not loaded again and keeps its state (a page that failed to load is tried again with it). A name with a space, a colon or letters other than latin ones, or a value with a line break, is reported in the console and not added. */
    setExtraHeader(name: string, value: string): void;
    /** Stores a value under the key in this view's own metadata; the page does not see it, and destroy() clears it. setMeta({ key: value, ... }) stores each key. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomWebViewMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomWebViewMeta>): void;
    /** The page's zoom as a factor (1 = 100%); 0 or a non-number is 1, and a negative value is ignored. */
    setZoomLevel(level: number): void;
    /** Width and height in screen pixels: the whole screen by default. Reading gives a new Vector2 (a component left at the whole screen reads as the screen's size now, and follows it); assigning takes whole pixels, and a component that is not above 0 is the whole screen. A view keeps its pixels when the screen changes size. */
    size: Vector2;
    /** Texture dictionary for a world, headless or dictionary-backed view. Returns `null` for screen and model views. */
    readonly textureDict: string | null;
    /** Texture name, or `null` if the view has no `textureDict`. */
    readonly textureName: string | null;
    /** Always 5, BaseObjectType.WebView. */
    readonly type: number;
    /** Takes keyboard focus from this view (focused becomes false); when unfocusedUrl is set and differs from url, the page loads it. */
    unfocus(): void;
    /** "" by default. When set, giving up focus through unfocus(), focused = false or hiding loads this URL into the view (focus taken by another view does not). A URL the view may not load is named in the client's log when it is assigned, and throws when the focus is given up, which happens all the same. */
    unfocusedUrl: string;
    /** The page's URL. Assigning another checks it as the constructor does (an absolute http(s) URL on the server's own hosts, without traversal or credentials; otherwise it throws) and loads it, shown or not. http://resource/<path> is that file of the view's resource: it reads back as varion.assetUrl(resource, path). */
    url: string;
    /** True until destroy(); a resource's views are destroyed when the resource stops. */
    readonly valid: boolean;
    /** Hiding a focused view releases focus. Showing a view keeps the current focus. Hidden pages still load. */
    visible: boolean;
    /** A copy of the world placement, or `null` for other views. Set individual fields to update them in place. Setting this on a non-world view throws. */
    get world(): WebViewWorld | null;
    set world(value: Partial<WebViewWorld>);
    /** Whether the view is on screen: for a view attached to an entity, whether any part of it is, by the client's last snapshot (false while the entity's point is behind the camera, and until the snapshot says so); for any other view, visible. */
    readonly worldOnScreen: boolean;
    /** Drawing order among visible views, higher on top, as a whole number, 0 by default; of views with the same z the one created later is on top. */
    z: number;
}

export class Worker {
    /** Creates a worker of this resource for a client file of the resource (in the game) or an allowed URL; it runs after `start()` and goes when the resource stops. A resource holds at most `Worker.maxWorkers` (8) workers: one more throws an `Error`. */
    constructor(filePath: string);
    /** Throws in the game: its workers share no memory (an Error with code worker-shared-memory-refused, or a TypeError for anything but a SharedArrayBuffer). */
    static addSharedArrayBuffer(buffer: SharedArrayBuffer): number;
    /** The buffer added under the id, null for none; in the game always null, since nothing can be added. */
    static getSharedArrayBuffer(id: number): SharedArrayBuffer | null;
    /** Each resource can hold 8 workers from construction until `destroy()`, even before `start()`. Creating a ninth throws. The client can run at most 16 worker threads. */
    static readonly maxWorkers: number;
    /** Forgets the buffer and tells every worker; in the game each worker only gets that notice as a plain message. */
    static removeSharedArrayBuffer(id: number): void;
    /** Terminates the worker and drops its queued messages and handlers; valid turns false. A resource's workers are destroyed when it stops. */
    destroy(): void;
    /** Sends an event to the worker. Before `start()` and during a pause, messages wait. The client limits a JSON message to 4 MiB and each queue to 1,024 messages or 32 MiB per worker in each direction. Functions, Map, Set, binary data and cycles cause `DataCloneError` (`worker-message-not-cloneable`). Sending after `destroy()` throws. */
    emit(eventName: string, ...args: unknown[]): void;
    /** The path given. In the game it names a client file of the resource that is among its client files: "/<path>" from the resource root, "@<resource>/<path>", anything else from the folder of its client main script. */
    readonly filePath: string;
    /** True between pause() and resume(). */
    readonly isPaused: boolean;
    /** Removes the handler from that event, also one added with once, or every handler of the event when none is given. */
    off(eventName: string, handler?: (...args: any[]) => void): void;
    /** Adds a handler for an event the worker sends with varion.emit, for message (its plain postMessage data) or for error (message, { reason, filename, lineno, colno, stack }). The same function is kept once; a non-function throws a TypeError, and nothing is returned. */
    on(eventName: string, handler: (...args: any[]) => void): void;
    /** Like on, for the next such event only. */
    once(eventName: string, handler: (...args: any[]) => void): void;
    /** Stops the worker's event loop until resume(): in the game its timers that come due and the messages it gets wait, and this side holds its events and messages. Code the worker is running at that moment is not interrupted. The WebView2 page's workers only have their messages held. */
    pause(): void;
    /** Starts the worker's event loop again: the held messages arrive in order, then its timers that came due run in due order, an interval once; then this side sends the messages queued while paused and delivers the held events. */
    resume(): void;
    /** Starts the worker once; later calls and a destroyed worker do nothing. In the game it runs the resource's file at filePath in its own engine without natives, fetch or WebSocket, and a file that cannot start is reported to error. */
    start(): void;
    /** True until destroy(). */
    readonly valid: boolean;
}

export class WorldObject {
    /** Only a base class for `instanceof`: the blips, markers, checkpoints and colshapes this client creates, and all entities, extend it. The objects come from their own classes. */
    private constructor();
    /** BaseObject.getByID for the world objects: a player, vehicle, ped, object, virtual entity, blip, checkpoint, colshape or marker of that type and id; null for a text label, which is no WorldObject, and for none. */
    static getByID(type: number, id: number): PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity | Blip | Checkpoint | ColShape | Marker | null;
    /** BaseObject.getByRemoteID for the world objects: the server's player, vehicle, ped, object, virtual entity, blip, checkpoint, colshape or marker of that type and id; null for a text label, which is no WorldObject, and for none. */
    static getByRemoteID(type: number, remoteId: number): PlayerLocal | Player | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity | Blip | Checkpoint | ColShape | Marker | null;
    /** Removes what this client made itself (a local entity, blip, marker, checkpoint, colshape). What the server made is the server's to remove: see the class of the object for what its destroy does. */
    destroy(): void | Promise<boolean>;
    /** The dimension it is in: a player's or server entity's by the newest snapshot (0 when not known), a native vehicle's or NPC's the local player's (the server sends only those), the local player's own; a local entity's own setting, which assigning changes (-2147483648: every dimension). A blip, marker, checkpoint or colshape this client made has its own. */
    readonly dimension: number;
    /** Its id: a player's or server entity's server id (a native vehicle's or NPC's is the id server scripts know it by, 65536 and up), the local player's own (0 before its first state), a local entity's negative id. A blip, marker, checkpoint or colshape this client made has a negative id of its own kind. */
    readonly id: number;
    /** True for what the server made: other players, server vehicles, peds, objects and virtual entities, native vehicles and NPCs; false for the local player and for what this client made. Blips, markers, checkpoints and colshapes this client made read false. */
    readonly isRemote: boolean;
    /** Its position: a player's or server entity's by the newest snapshot (read from GTA while it is streamed in, else the last synced one); the local player's from its own state (the world origin before the first one, with a warning logged once); a native vehicle's or NPC's read from GTA on each read ({0,0,0} while it has none); a local entity's own, which assigning moves. A blip, marker, checkpoint or colshape this client made: where it is. */
    readonly pos: Vector3;
    /** The same as id. A blip, marker, checkpoint or colshape this client made reads 0. */
    readonly remoteId: number;
    /** The same as id. A blip, marker, checkpoint or colshape this client made reads 0. */
    readonly remoteID: number;
    /** Its BaseObjectType: Player 0, Vehicle 1, Ped 2, Object 3, VirtualEntity 20; LocalObject 19, LocalPed 24, LocalVehicle 25; Blip 4, Colshape 7, Checkpoint 8, Marker 22. */
    readonly type: number;
    /** True while this entity remains in the snapshot or is bound to this client. The local player needs an ID. Local entities stay valid until destroyed. Reusing an ID does not revive an old reference. */
    readonly valid: boolean;
}

export const console: {
    /** The F8 console the server gives this player: "off", "player" or "developer". */
    readonly access: "off" | "player" | "developer";
    /** Adds a command to the F8 console: it is offered while the player types and runs here, with what he typed after the name. A string the handler returns (or resolves with) is printed under the command. A command for "developer" runs only while console.access is "developer". The command goes with its resource. */
    addCommand(options: string | ConsoleCommandOptions, handler: (...args: string[]) => string | void | Promise<string | void>): void;
    /** Takes a command of this resource out of the console; false when there is none by that name. */
    removeCommand(name: string): boolean;
};

export const game: {
    /** Calls a native by name or hash and returns the game's result: with output parameters a tuple, the result first. Use a bigint or a hex string for 64-bit hashes. */
    invoke<H extends NativeHash>(native: H, ...args: unknown[]): NativeResult<H, 'sync'>;
    /** Waits for the game result, including output parameters. */
    invokeAsync<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'auto'>>;
    /** Converts a scalar result; a tuple of output parameters stays as it is. */
    invokeFloat<H extends NativeHash>(native: H, ...args: unknown[]): NativeSyncResult<H, 'float', 0>;
    /** Converts a scalar result and preserves output tuples. */
    invokeFloatAsync<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'float'>>;
    /** Converts a scalar result; a tuple of output parameters stays as it is. */
    invokeString<H extends NativeHash>(native: H, ...args: unknown[]): NativeSyncResult<H, 'string', ''>;
    /** Converts a scalar result and preserves output tuples. */
    invokeStringAsync<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'string'>>;
    /** Converts a scalar result; a tuple of output parameters stays as it is. */
    invokeVector3<H extends NativeHash>(native: H, ...args: unknown[]): NativeSyncResult<H, 'vector3', Vector3Like>;
    /** Converts a scalar result and preserves output tuples. */
    invokeVector3Async<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'vector3'>>;
    /** GTA's joaat hash of the text in lower case, as an unsigned 32-bit number; an array gives an array of hashes. Anything else is hashed as its text, a falsy value as "" (0). */
    joaat(text: string): number;
    joaat(texts: string[]): number[];
};

export const natives: {
    /** Calls a native by name or hash and returns the game's result: with output parameters a tuple, the result first. Use a bigint or a hex string for 64-bit hashes. */
    invoke<H extends NativeHash>(native: H, ...args: unknown[]): NativeResult<H, 'sync'>;
    /** Waits for the game result, including output parameters. */
    invokeAsync<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'auto'>>;
    /** Converts a scalar result; a tuple of output parameters stays as it is. */
    invokeFloat<H extends NativeHash>(native: H, ...args: unknown[]): NativeSyncResult<H, 'float', 0>;
    /** Converts a scalar result and preserves output tuples. */
    invokeFloatAsync<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'float'>>;
    /** Converts a scalar result; a tuple of output parameters stays as it is. */
    invokeString<H extends NativeHash>(native: H, ...args: unknown[]): NativeSyncResult<H, 'string', ''>;
    /** Converts a scalar result and preserves output tuples. */
    invokeStringAsync<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'string'>>;
    /** Converts a scalar result; a tuple of output parameters stays as it is. */
    invokeVector3<H extends NativeHash>(native: H, ...args: unknown[]): NativeSyncResult<H, 'vector3', Vector3Like>;
    /** Converts a scalar result and preserves output tuples. */
    invokeVector3Async<H extends NativeHash>(native: H, ...args: unknown[]): Promise<NativeResult<H, 'vector3'>>;
};

/** Every event name the runtime emits. */
export type VarionEventName =
    | "anyResourceError"
    | "anyResourceStart"
    | "anyResourceStop"
    | "baseObjectCreate"
    | "baseObjectRemove"
    | "changedVehicleSeat"
    | "connectionComplete"
    | "connectionQueue"
    | "connectionState"
    | "consoleCommand"
    | "disconnect"
    | "discordActivityCleared"
    | "discordActivityUpdate"
    | "discordDisconnect"
    | "discordReady"
    | "discordUserChange"
    | "enteredVehicle"
    | "entityEnterColshape"
    | "entityHitEntity"
    | "entityLeaveColshape"
    | "entityStreamIn"
    | "entityStreamOut"
    | "everyTick"
    | "gameEntityCreate"
    | "gameEntityDestroy"
    | "gamepadButtonDown"
    | "gamepadButtonUp"
    | "gamepadConnected"
    | "gamepadDisconnected"
    | "globalMetaChange"
    | "globalSyncedMetaChange"
    | "headshotBase64"
    | "incomingDamage"
    | "keydown"
    | "keyup"
    | "leftVehicle"
    | "localEntityFailed"
    | "localMetaChange"
    | "localStorageError"
    | "localeChange"
    | "metaChange"
    | "netOwnerChange"
    | "playerAnimationChange"
    | "playerBulletHit"
    | "playerDeath"
    | "playerDimensionChange"
    | "playerEnterCheckpoint"
    | "playerEnterColShape"
    | "playerExitCheckpoint"
    | "playerExitColShape"
    | "playerInteriorChange"
    | "playerSpawn"
    | "playerStartTalking"
    | "playerStopTalking"
    | "playerWeaponChange"
    | "playerWeaponShoot"
    | "removeEntity"
    | "resourceError"
    | "resourceStart"
    | "resourceStop"
    | "spawned"
    | "startEnteringVehicle"
    | "startLeavingVehicle"
    | "streamChanged"
    | "streamMounted"
    | "streamSyncedMetaChange"
    | "syncedMetaChange"
    | "taskChange"
    | "virtualEntityPositionChange"
    | "virtualEntityStreamIn"
    | "virtualEntityStreamOut"
    | "voiceChannelChange"
    | "voiceChannelCreate"
    | "voiceChannelDestroy"
    | "voiceConnection"
    | "voicePushToTalk"
    | "weaponDamage"
    | "webViewDestroyed"
    | "windowFocusChange"
    | "windowResolutionChange"
    | "worldObjectPositionChange"
    | "worldObjectStreamIn"
    | "worldObjectStreamOut"
    | (string & {});

/** Handler parameters of the documented events. */
export interface VarionEvents {
    /** A client resource failed to load or run; it gets resourceError first. */
    anyResourceError(resourceName: string): void;
    /** A client resource started. */
    anyResourceStart(resourceName: string): void;
    /** A client resource stopped. */
    anyResourceStop(resourceName: string): void;
    /** An object appeared on this client: an entity got its GTA entity, a script made a blip, marker, colshape or another object, or the server's blip, marker, checkpoint, colshape or text label reached this client (once; a later change is the same object). */
    baseObjectCreate(baseObject: BaseObject): void;
    /** An object went from this client, the server's blips, markers, checkpoints, colshapes and text labels too; it is still valid in the handler. */
    baseObjectRemove(baseObject: BaseObject): void;
    /** The local player moved to another seat. Seats: 1 = driver, 2 = front passenger, 3-4 = rear. */
    changedVehicleSeat(vehicle: Vehicle, oldSeat: number, newSeat: number): void;
    /** The client is in the game: connected, loaded and spawned. `hasMapChanged` is always false. */
    connectionComplete(hasMapChanged: boolean): void;
    /** The server holds the client in its connection queue. */
    connectionQueue(position: number, total: number): void;
    /** The connection moved to another step; `message` comes with some steps, an error's text among them. */
    connectionState(phase: "idle" | "connecting" | "authenticated" | "resources" | "waiting" | "spawning" | "ready" | "error", message?: string): void;
    /** A line typed in the F8 console: the command as typed and the words after it. Built-in commands (matched in any case) come here too. */
    consoleCommand(name: string, ...args: string[]): void;
    /** The connection to the server ended; the client stops the resources next (resourceStop). When the player goes to another server, only resourceStop comes. */
    disconnect(): void;
    /** A script cleared the Discord status (Discord.clearActivity). */
    discordActivityCleared(): void;
    /** A script set the Discord status (Discord.updateActivity). */
    discordActivityUpdate(activity: DiscordActivityOptions): void;
    /** The Discord account is no longer known: Discord was closed or logged out. */
    discordDisconnect(): void;
    /** The Discord account of the player is known: the one the Discord app on this computer runs. */
    discordReady(user: DiscordUser): void;
    /** The Discord account changed; the new user and the previous one. */
    discordUserChange(user: DiscordUser, previous: DiscordUser): void;
    /** The local player got into a vehicle. Seats: 1 = driver, 2 = front passenger, 3-4 = rear. */
    enteredVehicle(vehicle: Vehicle, seat: number): void;
    /** An entity entered a colshape or checkpoint. A colshape of this client's scripts is tested with each local player snapshot against the local player, the players streamed in and, unless playersOnly, the streamed vehicles, peds and objects and the scripts' own entities; its checkpoints against players. A server colshape or checkpoint reports the local player. */
    entityEnterColshape(colshape: Colshape | Checkpoint, entity: Entity): void;
    /** The local player hit an entity. */
    entityHitEntity(source: Player, target: Entity, weaponHash: number): void;
    /** An entity left a colshape or checkpoint (see entityEnterColshape). An entity of this client's scripts that streams out while inside leaves too, a server entity that streams out or is deleted leaves without this event; destroying a colshape or checkpoint of this client's scripts makes whoever is inside leave, while it is still valid. */
    entityLeaveColshape(colshape: Colshape | Checkpoint, entity: Entity): void;
    /** The server streamed an entity to this client. Raw data, not the entity: gameEntityCreate gives the entity once GTA has it. */
    entityStreamIn(info: { entityId: number; generation: number; entityType: number; model: number; scriptId: number }): void;
    /** The server took an entity away from this client. Raw data, not the entity: gameEntityDestroy gives the entity. */
    entityStreamOut(info: { entityId: number; generation: number; entityType: number; model: number; scriptId: number }): void;
    /** Every frame. */
    everyTick(): void;
    /** GTA created the entity on this client: it streamed in, or a local entity was made. `scriptID` is set. */
    gameEntityCreate(entity: Entity): void;
    /** GTA removed the entity on this client. */
    gameEntityDestroy(entity: Entity): void;
    /** A gamepad button went down. The index is its current position in the connected list. */
    gamepadButtonDown(index: number, button: number): void;
    /** A gamepad button went up. The index is its current position in the connected list. */
    gamepadButtonUp(index: number, button: number): void;
    /** A gamepad appeared in the connected list. The index is its current position, and gamepad.id is its XInput slot number. */
    gamepadConnected(index: number, gamepad: GamepadState<true>): void;
    /** A gamepad left the connected list. The index is its previous position; the last state is sent with connected false. Clear input held for this slot on disconnect: it does not send button releases. */
    gamepadDisconnected(index: number, gamepad: GamepadState<false>): void;
    /** `varion.setMeta` data of this client changed; it never reaches the server. `value` is undefined after a delete. */
    globalMetaChange(key: string, value: any, oldValue: any): void;
    /** The server changed `varion.setSyncedMeta` data. `value` is undefined after a delete. */
    globalSyncedMetaChange(key: string, value: any, oldValue: any): void;
    /** A headshot picture is ready: PNG data in base64. */
    headshotBase64(base64Png: string): void;
    /** Someone hit the local player. weaponDamage comes right after. */
    incomingDamage(attacker: Player | null, weaponHash: number, damage: number, bodyPart: number): void;
    /** Virtual key code (113 = F2). */
    keydown(keyCode: number): void;
    /** Virtual key code (113 = F2). */
    keyup(keyCode: number): void;
    /** The local player got out of a vehicle. Seats: 1 = driver, 2 = front passenger, 3-4 = rear. */
    leftVehicle(vehicle: Vehicle, seat: number): void;
    /** The player's language changed. */
    localeChange(locale: string): void;
    /** GTA could not create a local entity; the client stopped trying. */
    localEntityFailed(entity: Entity, reason: string): void;
    /** The server changed data only this player gets (`player.setLocalMeta`). `value` is undefined after a delete. */
    localMetaChange(key: string, value: any, oldValue: any): void;
    /** Saving or loading this resource's LocalStorage failed. */
    localStorageError(operation: string, detail: string): void;
    /** `entity.setMeta` data of this client changed; it never reaches the server. `value` is undefined after a delete. */
    metaChange(entity: BaseObject, key: string, value: any, oldValue: any): void;
    /** The local player started or stopped simulating an entity. `owner` null: nobody simulates it now. */
    netOwnerChange(entity: Entity, owner: Player | null, oldOwner: Player | null): void;
    /** The animation of another player changed: hashes of the old and new dictionary and name. Not while GTA itself syncs the players (the default): the client is not told of their animations then. */
    playerAnimationChange(player: Player, oldAnimDict: number, newAnimDict: number, oldAnimName: number, newAnimName: number): void;
    /** A bullet of the local player hit an entity; not for melee. */
    playerBulletHit(weaponHash: number, target: Entity, position: Vector3): void;
    /** A player died. `killer` is null when nobody killed the player. */
    playerDeath(player: Player | null, killer: Player | null, weaponHash: number): void;
    /** The local player moved to another dimension. */
    playerDimensionChange(player: Player, oldDimension: number, newDimension: number): void;
    /** The local player entered a checkpoint. Its id, not the Checkpoint. */
    playerEnterCheckpoint(info: { checkpointId: number }): void;
    /** The local player entered a colshape. entityEnterColshape, which reports others too, follows. */
    playerEnterColShape(colshape: Colshape): void;
    /** The local player left a checkpoint. Its id, not the Checkpoint. */
    playerExitCheckpoint(info: { checkpointId: number }): void;
    /** The local player left a colshape. entityLeaveColshape, which reports others too, follows. */
    playerExitColShape(colshape: Colshape): void;
    /** The local player entered or left an interior; 0 is outside. */
    playerInteriorChange(player: Player, oldInterior: number, newInterior: number): void;
    /** A player spawned: the local player once GTA shows the new ped, another player when the server says so or when it first streams in. */
    playerSpawn(player: Player): void;
    /** A player started talking on voice chat. One who is not streamed in here has only an `id`: `valid` is false, `scriptID` 0 and `name` empty. */
    playerStartTalking(player: Player): void;
    /** A player stopped talking on voice chat: the same object playerStartTalking gave, also when the player is no longer here. */
    playerStopTalking(player: Player): void;
    /** The local player switched weapons; the hashes, 0 for none. */
    playerWeaponChange(oldWeapon: number, newWeapon: number): void;
    /** The local player fired: once per shot, counted from the ammo. */
    playerWeaponShoot(weaponHash: number, totalAmmo: number, ammoInClip: number): void;
    /** The twin of gameEntityDestroy, right after it. */
    removeEntity(entity: Entity): void;
    /** This resource failed to load or run, or one of its event handlers or timers threw. On the client `file` is empty and `line` 0; the client log has the details. A throw in a resourceError handler is only logged. */
    resourceError(error: Error, file: string, line: number, stack: string): void;
    /** Delivered to the resource being started. errored, is always false here: a resource whose top-level code threw does not start. */
    resourceStart(errored: boolean): void;
    /** Delivered to the resource being stopped, with its name. */
    resourceStop(resourceName: string): void;
    /** The local player spawned; right after its playerSpawn. */
    spawned(): void;
    /** The local player started getting into a vehicle; the seat it heads for (0 if GTA does not say). Return false (synchronously) to stop the entry: GTA’s task has begun by then, and CLEAR_PED_TASKS on the local ped stops it. */
    startEnteringVehicle(vehicle: Vehicle, seat: number, player: Player): boolean | void;
    /** The local player started getting out of a vehicle. Return false (synchronously) to keep it in: CLEAR_PED_TASKS stops GTA's exit task and SET_PED_INTO_VEHICLE puts the ped back in its seat. */
    startLeavingVehicle(vehicle: Vehicle, seat: number, player: Player): boolean | void;
    /** The client finished updating streamed file registrations in the running session. Resident assets can still be waiting for GTA to reload them. Also available as `stream:changed`. */
    streamChanged(report: { added: number; overridden: number; replaced: number; unchanged: number; removed: number; failed: number }): void;
    /** The client mounted the server's packs (clothes, maps): counts of what loaded, failed and was left out (`leftOut`: files whose name GTA or another file of the server already has). `mountFailed` is true when something failed, and `reason` then says what. */
    streamMounted(report: Record<string, number | boolean | string>): void;
    /** The server changed stream-synced data of an object this client has. `value` is undefined after a delete. */
    streamSyncedMetaChange(entity: BaseObject, key: string, value: any, oldValue: any): void;
    /** The server changed synced data of an object this client has. `value` is undefined after a delete. */
    syncedMetaChange(entity: BaseObject, key: string, value: any, oldValue: any): void;
    /** The task the local ped runs changed: the types (eTaskTypeIndex) of the innermost active task of its primary task tree, the old one and the new one, checked every script tick. A handler’s return value changes nothing: false does not cancel the task here. Not raised on a build where GTA’s task offsets are not found (logged once). */
    taskChange(oldTask: number, newTask: number): void;
    /** A streamed virtual entity moved; worldObjectPositionChange gives its old position. */
    virtualEntityPositionChange(entity: VirtualEntity): void;
    /** A virtual entity streamed in. */
    virtualEntityStreamIn(entity: VirtualEntity): void;
    /** A virtual entity streamed out. */
    virtualEntityStreamOut(entity: VirtualEntity): void;
    /** The local player's voice channel changed: the old and new channel ids. */
    voiceChannelChange(oldChannel: number, newChannel: number): void;
    /** A voice channel appeared. */
    voiceChannelCreate(channel: VoiceChannel): void;
    /** A voice channel went; its id. */
    voiceChannelDestroy(channelId: number): void;
    /** The voice connection changed state: a VoiceConnectionState. */
    voiceConnection(state: number): void;
    /** The push-to-talk key went down or up. */
    voicePushToTalk(pressed: boolean): void;
    /** A hit the local player took (`target` is the local player) or made (`sourceEntity` is). For a hit the local player made, the claim waits for the handlers (at most 300 ms) before it goes to the server: false cancels it, a number is sent as the damage instead; the server still decides with its own weaponDamage. A hit taken is told only. */
    weaponDamage(target: Entity, weaponHash: number, damage: number, offset: Vector3, bodyPart: number, sourceEntity: Player | null): number | boolean | void;
    /** A WebView was destroyed; its id. */
    webViewDestroyed(id: number): void;
    /** The game window gained or lost focus. */
    windowFocusChange(focused: boolean): void;
    /** The game window changed size. */
    windowResolutionChange(oldResolution: { x: number; y: number; measured: boolean }, newResolution: { x: number; y: number; measured: boolean }): void;
    /** A streamed virtual entity moved; its old position. */
    worldObjectPositionChange(object: WorldObject, oldPos: Vector3Like): void;
    /** An entity or a virtual entity streamed in. */
    worldObjectStreamIn(object: WorldObject): void;
    /** An entity or a virtual entity streamed out. */
    worldObjectStreamOut(object: WorldObject): void;
}

declare const varion: {
    /** GTA's own text lookup answers the label with this text (shop names of add-on vehicles and clothes, help and notification labels); case does not matter. The label is its name or its hash (a number). One table for the whole game; a resource's labels go when it stops, and all when the session ends. An empty label throws. */
    addGxtText(label: string | number, text: string): void;
    /** Applies a voice filter to how this client hears the player, given as an AudioFilter or its hash: the effects a client script gave a filter of that name (AudioFilter add*Effect) shape the voice; a filter without effects changes it only when it is walkietalkie, phone or underwater. False for a player id outside 1..65534 or a hash of 0. removeVoiceFilter, removeVoicePlayer, the player leaving the server or the end of the session drop it. */
    addVoiceFilter(player: Player | PlayerLocal | number, filter: AudioFilter | number): boolean;
    /** Replaces this client's table of HandlingData values by model hash (a decimal string key) and saves it for this server, as setField does. The handling fields in it reach GTA once a vehicle of the model is in the game and stay there (checked once a second); an argument that is not an object is ignored. */
    applyHandlingOverrides(overrides: Record<string, Record<string, number>>): void;
    /** Takes the given fields of each named level (ZOOM_LEVEL_0 ... ZOOM_LEVEL_GALLERY_MAXIMIZE, as MapZoomData.get names them) as if a script had assigned them: written into GTA's zoom data and saved for this server. A name GTA does not have is left out; an argument that is not an object is ignored. */
    applyMapZoomOverrides(overrides: Record<string, { fZoomScale?: number; fZoomSpeed?: number; fScrollSpeed?: number; vTilesX?: number; vTilesY?: number }>): void;
    AreaBlip: typeof AreaBlip;
    /** URL of a file of a resource's client files, for WebView pages. `path` is a path inside the resource; given an address (https://...) it throws. */
    assetUrl(resourceName: string, path: string): string;
    Audio: typeof Audio;
    AudioCategories: typeof AudioCategories;
    AudioCategory: typeof AudioCategory;
    AudioFilter: typeof AudioFilter;
    AudioOutput: typeof AudioOutput;
    AudioOutputAttached: typeof AudioOutputAttached;
    AudioOutputFrontend: typeof AudioOutputFrontend;
    AudioOutputWorld: typeof AudioOutputWorld;
    BaseObject: typeof BaseObject;
    BaseObjectType: typeof BaseObjectType;
    /** Begins a method call on the minimap’s Scaleform movie with GTA’s own call setup, as BEGIN_SCALEFORM_MOVIE_METHOD on a script’s movie: the parameters and END_SCALEFORM_MOVIE_METHOD follow through the ordinary natives. False when GTA did not set the call up, outside the game, and on a build where the minimap movie or the setup is not found. A name that is not a string throws a TypeError. */
    beginScaleformMovieMethodMinimap(methodName: string): boolean;
    Blip: typeof Blip;
    BlipColor: typeof BlipColor;
    BlipSprite: typeof BlipSprite;
    BlipType: typeof BlipType;
    BodyPart: typeof BodyPart;
    /** The release channel this client was built for, such as "rc". */
    branch: string;
    /** Calls varion.onRpc(rpcName) on the server. Resolves with its result, rejects with its error, or after 30 s without an answer (error code VARION_RPC_TIMEOUT). */
    callServer<K extends string>(rpcName: K, ...args: CustomEventArgs<ICustomClientServerRpc, K>): Promise<CustomRpcResult<ICustomClientServerRpc, K>>;
    Checkpoint: typeof Checkpoint;
    CheckpointType: typeof CheckpointType;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, the id of a Timer: they share one numbering); an unknown number does nothing. */
    clearEveryTick(id: number): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, the id of a Timer: they share one numbering); an unknown number does nothing. */
    clearInterval(id: number): void;
    /** Unmutes every player this client muted for itself (Voice.mutePlayer, removeVoicePlayer); mutes in the server's voice channels stay. */
    clearLocallyMuted(): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, the id of a Timer: they share one numbering); an unknown number does nothing. */
    clearNextTick(id: number): void;
    /** Removes a ped's prop of that slot (CLEAR_PED_PROP), the ped given as an entity or its GTA handle; without a handle nothing happens. In the game a refused native call throws. */
    clearPedProp(ped: { scriptID: number } | number, component: number): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, the id of a Timer: they share one numbering); an unknown number does nothing. */
    clearTimeout(id: number): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, the id of a Timer: they share one numbering); an unknown number does nothing. */
    clearTimer(id: number): void;
    Colshape: typeof Colshape;
    ColShape: typeof ColShape;
    ColshapeCircle: typeof ColshapeCircle;
    ColshapeCuboid: typeof ColshapeCuboid;
    ColshapeCylinder: typeof ColshapeCylinder;
    ColshapePolygon: typeof ColshapePolygon;
    ColshapeRectangle: typeof ColshapeRectangle;
    ColshapeSphere: typeof ColshapeSphere;
    ColShapeType: typeof ColShapeType;
    ConfigFlag: typeof ConfigFlag;
    console: typeof console;
    CookiePriority: typeof CookiePriority;
    CookieSameSite: typeof CookieSameSite;
    /** Puts the text on the Windows clipboard once the player allows it (Permission.Clipboard, asked once). A refusal, or more than three writes at once and then one per 2 s, drops it silently; of several calls in one frame only the last is written. */
    copyToClipboard(text: string): void;
    /** True in a development build of the client (the one the developer kit runs), false in the release build players have. */
    debug: boolean;
    /** 0, the dimension a player is in by default. */
    defaultDimension: number;
    /** Removes a key of this client's local metadata here only and fires localMetaChange (key, undefined, old value); nothing goes to the server. A missing key does nothing. */
    deleteLocalMeta(key: string): void;
    /** Removes a key of this client's own global metadata (setMeta) and fires globalMetaChange (key, undefined, old value); a missing key does nothing. */
    deleteMeta(key: string): void;
    /** Requests deletion of a client-prefixed key on the local player. The boolean reports local submission only. With { confirm: true }, the promise resolves true if the server confirms the key is absent, false on refusal, and rejects if no decision arrives. */
    deleteStreamSyncedMeta(key: string): boolean;
    deleteStreamSyncedMeta(key: string, options: { confirm: true }): Promise<boolean>;
    Discord: typeof Discord;
    /** Whether the name is one of the values of varion.ConfigFlag ("DISABLE_IDLE_CAMERA" ...). */
    doesConfigFlagExist(flag: string): boolean;
    /** A local event for this client's own handlers, which get copies (arrays and plain objects copied, a Vector3 or RGBA made anew, an entity or function the same object). Names of the runtime's own events (keydown, resourceStart, playerDeath, connectionState and others) and names starting with varion: are refused with a warning. */
    emit<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomEmitEvent, K>): void;
    /** Fires a local event for every resource's handlers, as varion.emit does but without refusing the runtime's own event names, so it can fake keydown or playerSpawn; a handler that throws is logged. */
    emitRaw<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomEmitEvent, K>): void;
    /** The same function as callServer: calls the server's onRpc handler and resolves with its result; one made as the script loads, before the session is ready, goes once it is. Rejects with its error, after 30 s without an answer (code VARION_RPC_TIMEOUT), when the session ends (VARION_SESSION_RESET) or the resource stops (VARION_RESOURCE_STOPPED), and with a TypeError for an argument that cannot be sent. */
    emitRpc<K extends string>(rpcName: K, ...args: CustomEventArgs<ICustomClientServerRpc, K>): Promise<CustomRpcResult<ICustomClientServerRpc, K>>;
    /** A server object among the arguments goes as a reference; a value that cannot be sent (a cycle, a BigInt, a Map or Set, binary data) throws here. */
    emitServer<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomClientServerEvent, K>): void;
    /** As emitServer, but a Map, Set, Date, BigInt, undefined, NaN and the infinities arrive as they left; a cycle, or more than 15 objects, arrays or Sets inside one another (10 Maps), throws here. */
    emitServerRaw<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomClientServerEvent, K>): void;
    /** Like emitServer, but sent unreliably: it may never arrive. A server object among the arguments goes as a reference; a value that cannot be sent throws a TypeError here. */
    emitServerUnreliable<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomClientServerEvent, K>): void;
    Entity: typeof Entity;
    /** The same function as logError: a line at error level in the F8 console and the client's script log, under the calling resource's name. */
    error(...args: unknown[]): void;
    Event: typeof Event;
    /** Calls callback every frame until clearEveryTick or clearTimer gets the returned id, or the resource stops. A callback that is not a function throws a TypeError. */
    everyTick(callback: () => void): number;
    /** The calling resource's exports, which other resources get through varion.require(name) or Resource.getByName(name).exports; {} outside a resource's code. Assigning an object copies its properties in; the exports are emptied when the resource stops. */
    exports: Record<string, any>;
    /** An HTTP request (GET by default) to the server's own HTTP, asset or stream host; a path is taken relative to the server's HTTP address. Resolves with the status and the body as text (text and body are strings); rejects for another host or port, before the address is known, or after 15 s. */
    fetch(pathOrUrl: string, options?: { method?: string; body?: string; headers?: Record<string, string> }): Promise<{ ok: boolean; status: number; statusCode: number; url: string; text: string; body: string; headers: Record<string, string> }>;
    File: typeof File;
    FileEncoding: typeof FileEncoding;
    FocusData: typeof FocusData;
    Font: typeof Font;
    game: typeof game;
    /** Whether GTA gets keyboard and mouse now: false while any resource has turned the controls off (toggleGameControls) or a visible WebView has focus. The client confirms the state with each input snapshot. */
    gameControlsEnabled(): boolean;
    GameFont: typeof GameFont;
    Gamepad: typeof Gamepad;
    GamepadButton: typeof GamepadButton;
    /** Every client resource the server's manifest names, started or not; the same as getResources and Resource.all. */
    getAllResources(): Resource[];
    /** The unit vector the camera on screen looks along, from getCamRot; {x: 0, y: 1, z: 0} while the snapshot has no camera (getCamPos().measured false). */
    getCamForwardVector(): Vector3Like;
    /** The vertical field of view in degrees of the camera on screen from the last snapshot: the gameplay camera's (GET_GAMEPLAY_CAM_FOV), or GTA's final rendered camera's while a script camera renders; 50 before a snapshot, under another camera and before the world is up. */
    getCamFov(): number;
    /** The position of the camera on screen from the last snapshot (up to 20 a second), as a Vector3, whose measured (not listed among its keys) is true: the gameplay camera's, or GTA's final rendered camera's while a script camera renders (RENDER_SCRIPT_CAMS). Under another camera (cinematic, cutscene) and before the world is up it reads {0, 0, 0} with measured false. */
    getCamPos(): Vector3;
    /** The rotation in degrees (order 2) of the camera on screen from the last snapshot: the gameplay camera's, or GTA's final rendered camera's while a script camera renders; {0, 0, 0} under another camera and before the world is up. order is ignored. */
    getCamRot(order?: number): Vector3Like;
    /** The value the flag was given last: what setConfigFlag set reads back at once, and the client confirms it. A flag never set, and every flag after the session ends, reads as GTA's own behaviour: true for DISABLE_SP_ENTER_VEHICLE_CLIPSET, false for the others. */
    getConfigFlag(flag: string): boolean;
    /** The connection's current step: idle, connecting, authenticated, resources, waiting, spawning, ready or error, as connectionState names them. */
    getConnectionPhase(): string;
    /** The mouse cursor in the game window's client area as a Vector2: pixels, or 0..1 of its size with normalized true. Updated once a frame while in the game; {0, 0} before. */
    getCursorPos(normalized?: boolean): Vector2;
    /** The entities this client knows in that dimension: the local player once it has an id, other players, old-path vehicles, peds and objects, virtual entities, and the native vehicles and NPCs when it is the local player's dimension. */
    getEntitiesInDimension(dimension: number): Array<Player | PlayerLocal | Vehicle | NativeVehicle | Ped | NativePed | Object | VirtualEntity>;
    /** The same as getLocalEventListeners: the handlers on and once added for that event, the calling resource's handlers (outside a resource's code, every resource's); null or no name: the generic handlers of on(handler). */
    getEventListeners<E extends string | null = null>(eventName?: E): Array<E extends string ? VarionEventHandler<E> : (name: string, ...args: any[]) => void>;
    /** GTA's frame rate as a whole number, counted over about a second (at most 1000); 60 before the first count. */
    getFps(): number;
    /** The XInput controllers connected now (up to four), each holding the state of the last snapshot; [] without any. */
    getGamepads(): Gamepad[];
    /** The text GTA shows for a label, a varion.addGxtText one included; a label GTA does not have reads as "NULL", as GTA shows it. An empty label reads as the empty string. A hash (a number) reads the text varion.addGxtText set for it on this client, "NULL" for none: GTA reads its own labels by name only. */
    getGxtText(label: string | number): string;
    /** The picture of a registered ped headshot (the id REGISTER_PEDHEADSHOT returns) as a base64 PNG; the headshotBase64 event fires with it too. Rejects with a TypeError for an id that is not a whole number of 0 or more, when the capture fails, after 10 s or when the resource stops. */
    getHeadshotBase64(headshotId: number): Promise<string>;
    /** SHA-256 (64 lowercase hex digits) of the Rockstar account GTA signed in with: the same on every server and in every session of the account. "" until GTA has signed in to Rockstar's services, some seconds after it starts. The client reports it; a server cannot check it. */
    getLicenseHash(): string;
    /** The store of this copy of GTA as a LicenseType: Steam, Epic or Xbox when GTA was started with that store's launch parameter (useSteam, useEpic, useXboxPc, read in GTA), Rockstar for the Rockstar Games Launcher's own copy (none of them), None when the client cannot read them. */
    getLicenseType(): number;
    /** The language the launcher gave the client, else the one Windows shows its interface in, as a short code: the language alone ("ru" for ru-RU), with its own tag for some (cz, by, ua, rs, in_hd ...), and pt_br, nb_no, nn_no, zh_cn, zh_tw with their region; "en" when neither is known. localeChange fires when it changes. */
    getLocale(): string;
    /** The handlers on and once added for that local event, the calling resource's handlers (outside a resource's code, every resource's); null or no name: the generic handlers of on(handler). */
    getLocalEventListeners<E extends string | null = null>(eventName?: E): Array<E extends string ? VarionEventHandler<E> : (name: string, ...args: any[]) => void>;
    /** This client's own metadata (setLocalMeta); undefined when the key is not set. */
    getLocalMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerLocalMeta, K>;
    /** The keys of this client's local metadata: those the server set for this player (setLocalMeta there) and those setLocalMeta set here. */
    getLocalMetaKeys(): string[];
    /** A value of this client's own global metadata (setMeta), a copy of what was set; undefined for none. Not synced, and emptied when the session ends. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomGlobalMeta, K>;
    /** The keys of this client's own global metadata (setMeta). */
    getMetaKeys(): string[];
    /** How many real milliseconds a game minute lasts in GTA now (GET_MILLISECONDS_PER_GAME_MINUTE); where the game does not answer, the value last given to setMsPerGameMinute, 2000 by default. */
    getMsPerGameMinute(): number;
    /** The native NPCs this client's GTA has now, as the server reports them: Ped.all without the old path. */
    getNativePeds(): NativePed[];
    /** The native vehicles this client's GTA has now, its own and other clients', as the server reports them: Vehicle.all without the old path. */
    getNativeVehicles(): NativeVehicle[];
    /** The server's network clock in milliseconds as this client estimates it, read at the call: the last snapshot's value (every 50 ms) counted on by the time since it came; 0 before the first snapshot and without a connection. */
    getNetTime(): number;
    /** Object.all: the server's objects this client knows, streamed in or not; LocalObjects are not included. */
    getObjects(): Object[];
    /** The server's objects this client knows that are in that dimension. */
    getObjectsInDimension(dimension: number): Object[];
    /** A packed integer stat of the character slot (0 by default) through GET_PACKED_STAT_INT_CODE; null when the native call fails. */
    getPackedStat(index: number, characterSlot?: number): Promise<number | null>;
    /** A packed bool stat of the character slot (0 by default) through GET_PACKED_STAT_BOOL_CODE; null when the native call fails. */
    getPackedStatBool(index: number, characterSlot?: number): Promise<boolean | null>;
    /** Where a bone of a ped is in the world: GET_PED_BONE_COORDS of the ped’s script id and a bone id (SKEL_*). Without a synchronous native (the browser runtime) it is (0, 0, 0). */
    getPedBonePos(ped: number, boneId: number): Vector3;
    /** Ped.all: the old-path peds this client knows, then the native NPCs its GTA has now. */
    getPeds(): Array<Ped | NativePed>;
    /** The old-path peds this client knows in that dimension, plus the native NPCs when it is the local player's dimension (the server sends them for no other). */
    getPedsInDimension(dimension: number): Array<Ped | NativePed>;
    /** The player's answer for a Permission as a PermissionState: 0 Allowed, 1 Denied, 2 Unspecified (not asked yet), 3 Failed; an unknown permission reads 2. Microphone reads the WebRTC answer (the client asks for microphone and camera together), and All gives the worst of ScreenCapture, WebRTC and Clipboard. */
    getPermissionState(permission: number): number;
    /** The round-trip time to the server in milliseconds from the last snapshot; 0 without a connection. */
    getPing(): number;
    /** Player.all: the local player first (once it has an id), then every other player this client knows. */
    getPlayers(): Player[];
    /** The players this client knows in that dimension, the local player included once it is valid and there. */
    getPlayersInDimension(dimension: number): Player[];
    /** How many slots of GTA’s pool of that name are taken now; 0 as getPoolSize. */
    getPoolCount(poolName: string): number;
    /** The script ids of the entities in GTA’s pool of that name: "Object" and "Peds" (or "CObject", "CPed"); [] for any other pool, or without a synchronous native. A script id is made for each, as GTA makes one for a native. */
    getPoolEntities(poolName: string): number[];
    /** How many slots GTA’s pool of that name has, from the pools GTA asked the size of at start ("Peds", "Object" and the other names of gameconfig.xml); 0 for a name GTA did not ask about, or without a synchronous native (the browser runtime). */
    getPoolSize(poolName: string): number;
    /** The handlers onServer and onceServer added for that event, the calling resource's handlers (outside a resource's code, every resource's); null or no name: the generic handlers of onServer(handler). */
    getRemoteEventListeners<E extends string | null = null>(eventName?: E): Array<ListenerFor<ICustomServerClientEvent, E>>;
    /** The [config] table of a resource's resource.toml (this resource's by default) as a copy, nested tables included; {} for an unknown resource. */
    getResourceConfig(resourceName?: string): Record<string, any>;
    /** That resource's exports object, empty while it is stopped; undefined for a resource this client does not know. */
    getResourceExports(name: string): Record<string, any> | undefined;
    /** Where a client resource's files lie in the stream cache, path appended, in forward slashes ("<cache>/<name>/<path>", only "<name>/<path>" before the cache folder is known); "" for an unknown resource. */
    getResourcePath(name: string, path?: string): string;
    /** Every client resource the server's manifest names, started or not; the same as getAllResources and Resource.all. */
    getResources(): Resource[];
    /** The game's screen resolution in pixels (GET_ACTUAL_SCREEN_RESOLUTION) from the last snapshot, as a Vector2, with measured (not listed among its keys). Until the client has read it: 1920 x 1080 with measured false, and the first such call warns once. */
    getScreenResolution(): Vector2;
    /** The server address this client connected to, as it was given (a host name or an IP); "" before the server accepted the login. */
    getServerHost(): string;
    /** The IPv4 or IPv6 address the client's connection resolved the server's host to; the host as given (getServerHost) until the connection has resolved one. */
    getServerIp(): string;
    /** The name the server sent when it accepted the login; "" before. */
    getServerName(): string;
    /** The server port this client connected to; 0 before the server accepted the login. */
    getServerPort(): number;
    /** The server's Unix time in milliseconds, read at the call: the value it sent at login advanced by this client's clock, from the last snapshot (every 50 ms) counted on by the time since it came; 0 before the first snapshot. */
    getServerTime(): number;
    /** An integer stat by name (hashed as varion.hash): the StatName values (stamina, strength, lung_capacity, wheelie_ability, flying_ability, shooting_ability, stealth_ability) name the freemode character's skill stats (MP0_STAMINA ...); any other name is a GTA stat name. It is read through STAT_GET_INT, character slot -1 by default. Resolves null, warning once for the stat, when the read fails or the game does not answer within 150 ms. */
    getStat(name: string, slot?: number): Promise<number | null>;
    /** A bool stat by name through STAT_GET_BOOL, character slot -1 by default; null, warning once, when the read fails or the game does not answer within 150 ms. */
    getStatBool(name: string, slot?: number): Promise<boolean | null>;
    /** A float stat by name through STAT_GET_FLOAT, character slot -1 by default; null, warning once, when the read fails or the game does not answer within 150 ms. */
    getStatFloat(name: string, slot?: number): Promise<number | null>;
    /** A value of the server's global synced metadata (setSyncedMeta there), server references turned into this client's objects; undefined for none. It follows the server's changes (globalSyncedMetaChange fires) and is emptied when the session ends. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomGlobalSyncedMeta, K>;
    /** The keys of the server's global synced metadata on this client. */
    getSyncedMetaKeys(): string[];
    /** Packets to the server ENet judged lost since this runtime first saw the connection, as a bigint: ENet clears its counter every 10 s and the runtime adds up those windows, missing what was counted after the last snapshot before each clearing (under 50 ms). 0n while there is no connection; a new connection starts a new total. */
    getTotalPacketsLost(): bigint;
    /** Packets sent to the server since this runtime first saw the connection, as a bigint: ENet clears its counter every 10 s and the runtime adds up those windows, missing what was counted after the last snapshot before each clearing (under 50 ms). 0n while there is no connection; a new connection starts a new total. */
    getTotalPacketsSent(): bigint;
    /** The handlers onServerUnreliable and onceServerUnreliable added for that event, the calling resource's handlers (outside a resource's code, every resource's); null or no name: none, as it takes no generic handler. */
    getUnreliableRemoteEventListeners<E extends string | null = null>(eventName?: E): Array<ListenerFor<ICustomServerClientEvent, E>>;
    /** Returns a new handling object for a vehicle or GTA handle. Writes may affect every vehicle sharing the same handling. To change one vehicle, use `vehicle.handling`. */
    getVehicleHandling(vehicle: Vehicle | NativeVehicle | LocalVehicle | number): HandlingData;
    /** Vehicle.all: the old-path vehicles this client knows, then the native vehicles its GTA has now. */
    getVehicles(): Array<Vehicle | NativeVehicle>;
    /** The old-path vehicles this client knows in that dimension, plus the native ones when it is the local player's dimension (the server sends them for no other). */
    getVehiclesInDimension(dimension: number): Array<Vehicle | NativeVehicle>;
    /** A VoiceConnectionState from the last snapshot: 0 Disconnected (also while voice is off), 1 Connecting, 2 Connected, following the game connection. */
    getVoiceConnectionState(): number;
    /** The AudioFilter that addVoiceFilter last set on the player on this client; null for none, after removeVoiceFilter or removeVoicePlayer, once another player has taken the id of the one who left, and once the session ends, when the client drops it too. */
    getVoiceFilter(player: Player | PlayerLocal | number): AudioFilter | null;
    /** The non-spatial voice volume setVoiceNonSpatialVolume last set for the player on this client in this session, 1 by default; another player taking the id of the one who left, or the end of the session, resets it, as it does on the client. */
    getVoiceNonSpatialVolume(player: Player | PlayerLocal | number): number;
    /** The ids of the players in any voice channel this client knows, each once, from the last snapshot. */
    getVoicePlayers(): number[];
    /** The spatial voice volume setVoiceSpatialVolume last set for the player on this client in this session, 1 by default; another player taking the id of the one who left, or the end of the session, resets it, as it does on the client. */
    getVoiceSpatialVolume(player: Player | PlayerLocal | number): number;
    /** The dimension every player sees, -2147483648. */
    globalDimension: number;
    HandlingData: typeof HandlingData;
    /** GTA's hash of a name; a number is returned as its uint32. */
    hash(value: string | number): number;
    /** Whether this client's local metadata has the key (set by the server for this player or by setLocalMeta here). */
    hasLocalMeta(key: string): boolean;
    /** Whether this client's own global metadata (setMeta) has the key. */
    hasMeta(key: string): boolean;
    /** Whether getPermissionState(permission) is Allowed (0). */
    hasPermission(permission: number): boolean;
    /** Whether this client knows a client resource of that name, started or not. */
    hasResource(name: string): boolean;
    /** Whether the server's global synced metadata has the key on this client. */
    hasSyncedMeta(key: string): boolean;
    Http: typeof Http;
    HttpClient: typeof HttpClient;
    /** An http://, https:// or file:// URL as it is; anything else appended to the server's HTTP address, with a / added before it. Before the address is known the path comes back unchanged. */
    httpUrl(path: string): string;
    Interior: typeof Interior;
    InteriorPortal: typeof InteriorPortal;
    InteriorRoom: typeof InteriorRoom;
    /** Whether setCamFrozen(true) is in force. */
    isCamFrozen(): boolean;
    /** Always true on the client. */
    isClient: true;
    /** True when the connection phase is ready, else whether the network connection to the server is up, from the last snapshot. */
    isConnected(): boolean;
    /** Whether the F8 console is open, from the last snapshot. */
    isConsoleOpen(): boolean;
    /** Whether the cursor the scripts asked for is on screen: some resource's showCursor count is above 0 (none at start) and a WebView is visible. The cursor over an RmlDocument without a WebView, the client's own menus and the console are not counted. */
    isCursorVisible(): boolean;
    /** Whether the game window covers its whole monitor without a window frame, from the last snapshot; false before one. */
    isFullScreen(): boolean;
    /** Whether a window of the game's process is in the foreground, from the last snapshot; true before one. */
    isGameFocused(): boolean;
    /** Streamer mode: the Varion launcher has none, so always false. */
    isInStreamerMode(): boolean;
    /** Whether a key is held now, by Windows virtual-key code or varion.KeyCode name ("F2", "Shift"); an unknown name reads false. Updated once a frame while in the game; mouse buttons count only while the game window is in front. */
    isKeyDown(key: number | string): boolean;
    /** Windows' toggle bit of the key, by virtual-key code or varion.KeyCode name: on for the lock keys while they are on, and for any other key it flips with each press. Updated once a frame while in the game. */
    isKeyToggled(key: number | string): boolean;
    /** Whether GTA's pause menu or the client's F8 console is open (isPaused or isConsoleOpen), from the last snapshot. */
    isMenuOpen(): boolean;
    /** Whether GTA has the model loaded (HAS_MODEL_LOADED), by name or hash; rejects when the native call fails. */
    isModelLoaded(model: number | string): Promise<boolean>;
    /** Whether GTA's pause menu is open (IS_PAUSE_MENU_ACTIVE), from the last snapshot. */
    isPaused(): boolean;
    /** Whether the point is on the screen: in game GTA’s answer in this frame (GET_SCREEN_COORD_FROM_WORLD_COORD), false behind the camera and off the screen. Where natives cannot answer at once (the browser runtime) it is worldToScreen’s known, false while the snapshot has no camera and the game has not answered yet. */
    isPointOnScreen(x: number, y: number, z: number): boolean;
    isPointOnScreen(point: Vector3Like): boolean;
    /** Whether the radar is hidden (IS_RADAR_HIDDEN), from the last snapshot. */
    isRadarHidden(): boolean;
    /** Always false on the client. */
    isServer: false;
    /** Whether the model’s drawable embeds a texture of that name (a model name is hashed). The model must be loaded; false otherwise, outside the game, and on a build where GTA’s archetype lookup is not found. A texture name that is not a string throws a TypeError. */
    isTextureExistInArchetype(modelHash: number | string, targetTextureName: string): boolean;
    /** The same function as varion.hash: GTA's joaat hash of the text in lower case; a number comes back as its uint32. */
    joaat(value: string | number): number;
    Key: typeof Key;
    Keybind: typeof Keybind;
    KeyCode: typeof KeyCode;
    LicenseType: typeof LicenseType;
    /** Requests a model by name or hash. In game this may stall the frame while GTA streams assets. Use `waitForModel` to confirm availability, especially in the browser runtime. A refused native call throws. */
    loadModel(model: number | string): void;
    /** The same as waitForModel: requests the model and resolves to its hash once GTA has loaded it. Rejects after timeoutMs (default 10000, at least 500; code VARION_TIMEOUT), when a native call fails, or when the resource stops (VARION_RESOURCE_STOPPED). */
    loadModelAsync(model: number | string, timeoutMs?: number): Promise<number>;
    /** Loads a font file of the calling resource (.ttf, .otf) for every RML document, under the family name given; the path is read as RmlDocument's. RmlUi has no font of its own: without one no text is drawn. */
    loadRmlFont(path: string, name: string, italic?: boolean, bold?: boolean): void;
    /** Loads a .ytyp synchronously by name or resource stream path. Returns true if already requested or loaded successfully. Returns false for missing files, unavailable streaming or an unsupported runtime. Release it with `unloadYtyp`. */
    loadYtyp(path: string): boolean;
    /** The language the launcher gave the client, else the one Windows shows its interface in ("ru-RU"), up to 16 characters; "en" until the configuration arrives. localeChange fires when it changes; assigning only changes what getLocale returns until the next configuration. */
    locale: string;
    Locale: typeof Locale;
    LocalObject: typeof LocalObject;
    LocalPed: typeof LocalPed;
    LocalStorage: typeof LocalStorage;
    LocalVehicle: typeof LocalVehicle;
    /** Writes a line to the F8 console and the client's script log under the calling resource's name: strings as they are, other values as JSON (an Error with its stack, a bigint as 123n), joined by spaces. */
    log(...args: unknown[]): void;
    /** Like log, at debug level, and only while varion.debug is true (the client runs in debug mode). */
    logDebug(...args: unknown[]): void;
    /** Like log, at error level; the same function as varion.error. */
    logError(...args: unknown[]): void;
    /** Like log, at warning level; the same function as varion.warn. */
    logWarning(...args: unknown[]): void;
    MapZoomData: typeof MapZoomData;
    Marker: typeof Marker;
    MarkerType: typeof MarkerType;
    MemoryBuffer: typeof MemoryBuffer;
    ModelType: typeof ModelType;
    /** Stops (true, the default) or resumes capturing and sending the local player's microphone; Voice.muteInput reads the state. */
    muteInput(muted?: boolean): void;
    MValue: typeof MValue;
    natives: typeof natives;
    /** Calls callback once on the next frame. When scheduled inside a timer callback, it can run later in the same frame. Cancel it with clearNextTick using the returned id. */
    nextTick(callback: () => void): number;
    Object: typeof Object;
    /** Removes the handler from that local event: every registration of it this resource made with on or once. off(handler) removes one added with on(handler). Without a handler nothing is removed. */
    off<E extends VarionEventName>(event: E, handler: VarionEventHandler<E>): void;
    off(handler: (eventName: string, ...args: any[]) => void): void;
    /** Removes that onRpc handler, every registration of it this resource made; offRpc(rpcName) removes every handler of the name this resource made. With none left the server's calls fail with "unknown_rpc". */
    offRpc<K extends string>(rpcName: K, handler?: (...args: CustomEventArgs<ICustomServerClientRpc, K>) => CustomRpcResult<ICustomServerClientRpc, K> | Promise<CustomRpcResult<ICustomServerClientRpc, K>>): void;
    /** Removes the handler from that server event: every registration of it this resource made with onServer or onceServer. offServer(handler) removes one added with onServer(handler). Without a handler nothing is removed. */
    offServer<K extends string>(eventName: K, handler: (...args: CustomEventArgs<ICustomServerClientEvent, K>) => void): void;
    offServer(handler: (eventName: string, ...args: any[]) => void): void;
    /** Removes the handler from that unreliable server event: every registration of it this resource made with onServerUnreliable or onceServerUnreliable. */
    offServerUnreliable<K extends string>(eventName: K, handler: (...args: CustomEventArgs<ICustomServerClientEvent, K>) => void): void;
    /** The same as varion.off: removes the handler from that local event. Events a page sends are handled with WebView#on and removed with WebView#off. */
    offWebView(eventName: string, handler: (...args: any[]) => void): void;
    /** Adds a handler for a local event: one the runtime fires on this client (everyTick, keydown, playerSpawn and the rest) or one varion.emit sends. on(handler) gets only the events a script emits (varion.emit), its name first, after the handlers of that name. A handler added while the event is being sent hears it from the next one. Returns a handle whose destroy() removes it; a handler that throws is logged and the others still run. */
    on<E extends VarionEventName>(event: E, handler: VarionEventHandler<E>): VarionEventHandle;
    on(handler: (eventName: string, ...args: any[]) => void): VarionEventHandle;
    /** Like on, but the handler runs for the next such event only and is then removed; once(handler) for the next event of any name. */
    once<E extends VarionEventName>(event: E, handler: VarionEventHandler<E>): VarionEventHandle;
    once(handler: (eventName: string, ...args: any[]) => void): VarionEventHandle;
    /** Like onServer, for the next such event only; onceServer(handler) for the next server event of any name. */
    onceServer<K extends string>(eventName: K, handler: (...args: CustomEventArgs<ICustomServerClientEvent, K>) => void): VarionEventHandle;
    onceServer(handler: (eventName: string, ...args: any[]) => void): VarionEventHandle;
    /** Like onServerUnreliable, for the next such event only. */
    onceServerUnreliable<K extends string>(eventName: K, handler: (...args: CustomEventArgs<ICustomServerClientEvent, K>) => void): VarionEventHandle;
    /** The same as varion.once: the handler runs for the next local event of that name. Events a page sends (window.varion.emit) do not reach it; they arrive through WebView#on and WebView#once. */
    onceWebView(eventName: string, handler: (...args: any[]) => void): VarionEventHandle;
    /** Answers the server's player.emitRpc(rpcName, ...args) with what the handler returns, a Promise awaited; a throw, or a result that cannot be sent, rejects the server's call, and so does a returned Error. One handler per name in a resource: a second throws. With none the call fails with "unknown_rpc". */
    onRpc<K extends string>(rpcName: K, handler: (...args: CustomEventArgs<ICustomServerClientRpc, K>) => CustomRpcResult<ICustomServerClientRpc, K> | Promise<CustomRpcResult<ICustomServerClientRpc, K>>): VarionEventHandle;
    /** Adds a handler for an event the server sends this client (player.emit, emitAllClients); a Player, Vehicle, Ped or Object among the arguments arrives as this client's object of that id, null where it has none. onServer(handler) gets every event a handler of its name would, with the same arguments, the name first. Returns a handle whose destroy() removes it. */
    onServer<K extends string>(eventName: K, handler: (...args: CustomEventArgs<ICustomServerClientEvent, K>) => void): VarionEventHandle;
    onServer(handler: (eventName: string, ...args: any[]) => void): VarionEventHandle;
    /** Adds a handler for an event the server sends unreliably (player.emitUnreliable, emitAllClientsUnreliable), which may never arrive; arguments arrive as with onServer. Returns a handle whose destroy() removes it. */
    onServerUnreliable<K extends string>(eventName: K, handler: (...args: CustomEventArgs<ICustomServerClientEvent, K>) => void): VarionEventHandle;
    /** The same as varion.on: a handler for local events of that name. Events a page sends (window.varion.emit) do not reach it; they arrive through WebView#on. */
    onWebView(eventName: string, handler: (...args: any[]) => void): VarionEventHandle;
    Ped: typeof Ped;
    PedConfigFlag: typeof PedConfigFlag;
    Permission: typeof Permission;
    PermissionState: typeof PermissionState;
    Player: typeof Player;
    PointBlip: typeof PointBlip;
    Profiler: typeof Profiler;
    Quaternion: typeof Quaternion;
    RadiusBlip: typeof RadiusBlip;
    /** Traces a line in world coordinates using GTA collision. Resolves to null when nothing is hit. */
    raycast(from: Vector3Like, to: Vector3Like, options?: RaycastOptions): Promise<RaycastHit | null>;
    /** Reads a file like `File.read`. Returns an `ArrayBuffer` for `"binary"`, UTF-16 text for `"utf-16"` and UTF-8 text by default. Use `cache:<path>` for stored files or `resource:<name>/<path>` for a loaded resource. A failed read or an 8-second timeout rejects the promise. */
    readFile(path: string, encoding: "binary"): Promise<ArrayBuffer>;
    readFile(path: string, encoding?: "utf8" | "utf-8" | "utf-16"): Promise<string>;
    readFile(path: string, encoding?: string): Promise<string | ArrayBuffer>;
    /** Takes back a label varion.addGxtText set, by name or hash: GTA shows its own text again. An empty label throws. */
    removeGxtText(label: string | number): void;
    /** Unloads an IPL (REMOVE_IPL). In the game a refused native call throws. */
    removeIpl(ipl: string): void;
    /** Removes the voice filter addVoiceFilter set on the player; false for a player id outside 1..65534. */
    removeVoiceFilter(player: Player | PlayerLocal | number): boolean;
    /** Stops playing the player's voice on this client: mutes them here (clearLocallyMuted undoes it) and drops their playback, filter and talking state, so getVoiceFilter reads null for them; false for a player id outside 1..65534. */
    removeVoicePlayer(player: Player | PlayerLocal | number): boolean;
    Rendering: typeof Rendering;
    /** Loads an IPL (REQUEST_IPL). In the game a refused native call throws. */
    requestIpl(ipl: string): void;
    /** Asks the player for a Permission in a Windows dialog naming the server and resolves the PermissionState; an answered permission resolves at once and a "no" stays. Microphone is the WebRTC permission (the client asks for microphone and camera together), and All asks for ScreenCapture, WebRTC and Clipboard. Rejects for an unknown permission or after 60 s. */
    requestPermission(permission: number): Promise<number>;
    /** Alias of setStreamSyncedMeta, including its optional server confirmation. */
    requestStreamSyncedMetaSet<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, ClientStreamKey<K>>): boolean;
    requestStreamSyncedMetaSet<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, ClientStreamKey<K>>, options: { confirm: true }): Promise<boolean>;
    /** That resource's exports object, as getResourceExports; throws an Error for a resource this client does not know. A known but stopped resource gives its empty exports. */
    require(name: string): Record<string, any>;
    /** Resets every online stat of the character slot (0 by default) through STAT_RESET_ALL_ONLINE_CHARACTER_STATS; false when the native call throws. */
    resetAllStats(characterSlot?: number): boolean;
    /** Puts a minimap component ("minimap", "minimap_mask", "minimap_blur" ...) back where GTA had it. In the game an unknown component throws. */
    resetMinimapComponentPosition(name: string): void;
    /** setStat(name, 0, true): writes 0 into the integer stat and saves it; the name is read as setStat reads it. */
    resetStat(name: string): Promise<boolean>;
    Resource: typeof Resource;
    /** The name of the resource whose code is running. */
    readonly resourceName: string;
    RGBA: typeof RGBA;
    /** The flag toggleRmlControls set, false by default. */
    rmlControlsEnabled(): boolean;
    RmlDocument: typeof RmlDocument;
    RmlElement: typeof RmlElement;
    /** Projects a screen pixel along the camera ray at `depth` metres (default 100, minimum 1). Accepts `{ x, y }` from `getCursorPos()`. Ignores camera roll. `screenToWorldAsync` takes normalized coordinates. */
    screenToWorld(screenX: number, screenY: number, depth?: number): Vector3Like;
    screenToWorld(point: { x: number; y: number }, depth?: number): Vector3Like;
    /** Casts a ray from the camera on screen through the screen point given as 0..1 of the screen (depth 500 by default), with the camera's field of view and the screen's aspect, through GTA's line-of-sight test, and resolves its first hit with hit true, else the ray's end with hit false; when the game does not answer within 120 ms it resolves the same ray's point with hit false. The point may also be one object, { x, y }. */
    screenToWorldAsync(screenX: number, screenY: number, depth?: number): Promise<{ x: number; y: number; z: number; hit: boolean }>;
    screenToWorldAsync(point: { x: number; y: number }, depth?: number): Promise<{ x: number; y: number; z: number; hit: boolean }>;
    /** The same as `version`. */
    sdkVersion: string;
    Seat: typeof Seat;
    /** Pass `true` to lock the view and disable look controls. Pass `false` to restore the previous camera. The lock also ends when its resource stops or the session ends. */
    setCamFrozen(state: boolean): void;
    /** true (the default): apply the server's clock. false: let this client set the time of day, for example with networkOverrideClockTime. Server updates are kept while sync is off. Sync resumes when the resource that disabled it stops or the client reconnects. */
    setClockSyncActive(active: boolean): void;
    /** Sets a client flag for this session. `getConfigFlag` reflects the change immediately. GTA applies known flags from the next frame and ignores unknown names. See `ConfigFlag` for the individual effects. */
    setConfigFlag(flag: string, state: boolean): void;
    /** Moves the Windows cursor to that point of the game window's client area: pixels, or 0..1 of its size with normalized true; clamped to the area. */
    setCursorPos(pos: Vector2Like, normalized?: boolean): void;
    /** Calls callback every delayMs (default 0: every frame), checked once a frame, each run counted from the frame the last one ran. Returns an id for clearInterval or clearTimer; it ends when the resource stops, and a callback that is not a function throws a TypeError. */
    setInterval(callback: () => void, delayMs?: number): number;
    /** Sets a key of this client's local metadata here only: getLocalMeta returns the value as given, and localMetaChange fires (key, value, old value). Nothing goes to the server, whose next change of the key replaces it. */
    setLocalMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerLocalMeta, K>): void;
    /** Sets a key of this client's own global metadata, not synced: getMeta returns a copy of the value, and globalMetaChange fires (key, value, old value). Emptied when the session ends. A copy is stored and a copy read back: arrays and plain objects are copied, a Vector3 or RGBA made anew, an entity or function the same object. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomGlobalMeta, K>): void;
    /** Moves and sizes a minimap component ("minimap", "minimap_mask", "minimap_blur" ...) in GTA's frontend layout; only the first letter of alignX and alignY is used and a negative size counts as 0. In the game an unknown component or an empty alignment throws. */
    setMinimapComponentPosition(name: string, alignX: string, alignY: string, posX: number, posY: number, sizeX: number, sizeY: number): void;
    setMinimapComponentPosition(name: string, alignX: string, alignY: string, pos: Vector2Like, size: Vector2Like): void;
    /** Makes the minimap rectangular (true) or round (false). It is rectangular again when the resource stops or the session ends. In the game it throws when the client cannot find GTA's setting. */
    setMinimapIsRectangle(state: boolean): void;
    /** Sets how many real milliseconds a game minute lasts on this client (NETWORK_OVERRIDE_CLOCK_RATE), truncated and clamped to 1..2147483647; getMsPerGameMinute reads GTA's value back. It is GTA's 2000 again when the resource stops or the session ends. */
    setMsPerGameMinute(milliseconds: number): void;
    /** Writes a packed integer stat of the character slot (0 by default) through SET_PACKED_STAT_INT_CODE; false when the native call fails. */
    setPackedStat(index: number, value: number, characterSlot?: number): Promise<boolean>;
    /** Writes a packed bool stat of the character slot (0 by default) through SET_PACKED_STAT_BOOL_CODE; false when the native call fails. */
    setPackedStatBool(index: number, value: boolean, characterSlot?: number): Promise<boolean>;
    /** Applies clothing by collection name hash. Use 0 for the base game. Palette defaults to 0. A new call for the same ped and slot cancels any pending lookup. Lookup errors are logged. */
    setPedDlcClothes(ped: { scriptID: number } | number, dlc: number, component: number, drawable: number, texture: number, palette?: number): void;
    /** Applies a prop by collection name hash. Use 0 for the base game. A new call or clearPedProp for the same ped and slot cancels any pending lookup. Lookup errors are logged. */
    setPedDlcProp(ped: { scriptID: number } | number, dlc: number, component: number, drawable: number, texture: number): void;
    /** Sets the angular velocity of an entity (SET_ENTITY_ANGULAR_VELOCITY), given as an object or its GTA handle; without a handle nothing happens. In the game a refused native call throws. */
    setRotationVelocity(entity: { scriptID: number } | number, x: number, y: number, z: number): void;
    setRotationVelocity(entity: { scriptID: number } | number, velocity: Vector3Like): void;
    /** Writes an integer stat by name (hashed as varion.hash) through STAT_SET_INT: the StatName values (stamina, strength, lung_capacity, wheelie_ability, flying_ability, shooting_ability, stealth_ability) name the freemode character's skill stats (MP0_STAMINA ...); any other name is a GTA stat name. It is saved unless save is false. Resolves false when the write fails or the game does not answer within 150 ms. */
    setStat(name: string, value: number, save?: boolean): Promise<boolean>;
    /** Writes a bool stat by name through STAT_SET_BOOL, saved unless save is false; false when the write fails or the game does not answer within 150 ms. */
    setStatBool(name: string, value: boolean, save?: boolean): Promise<boolean>;
    /** Writes a float stat by name through STAT_SET_FLOAT, saved unless save is false; false when the write fails or the game does not answer within 150 ms. */
    setStatFloat(name: string, value: number, save?: boolean): Promise<boolean>;
    /** Requests a change to the local player’s stream-synced data. The key gets the client: prefix automatically. The server keeps up to 64 such keys and 64 KiB of keys and JSON values in all per player, accepts up to 64 KiB of changes in 4 s, and refuses the rest. The boolean reports local submission only. With { confirm: true }, the promise resolves true when the server holds the requested value, including an unchanged value, or false on refusal. A missing reply rejects the promise. Local data updates separately when the change arrives. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, ClientStreamKey<K>>): boolean;
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, ClientStreamKey<K>>, options: { confirm: true }): Promise<boolean>;
    /** Calls callback once after delayMs (default 0, negative counts as 0), checked once a frame, so never before the next frame. Returns an id for clearTimeout or clearTimer; it ends when the resource stops, and a callback that is not a function throws a TypeError. */
    setTimeout(callback: (value?: undefined) => void, delayMs?: number): number;
    /** Sets how loud this client plays the player in non-spatial voice channels, 0..2 (clamped; not a number counts as 1); false for a player id outside 1..65534. */
    setVoiceNonSpatialVolume(player: Player | PlayerLocal | number, volume: number): boolean;
    /** Sets how loud this client plays the player in spatial voice channels, 0..2 (clamped; not a number counts as 1); false for a player id outside 1..65534. */
    setVoiceSpatialVolume(player: Player | PlayerLocal | number, volume: number): boolean;
    /** Varion draws no watermark, so it changes nothing. */
    setWatermarkPosition(position: number): void;
    /** Sets the weather sequence while `setWeatherSyncActive(true)` is in effect. Pair each weather name or `WeatherType` ID with a duration multiplier. GTA supplies the base duration. The cycle follows server time and blends between entries. Only the first 256 pairs are considered. Unknown weather and zero multipliers are skipped. */
    setWeatherCycle(weathers: Array<string | number>, multipliers: number[]): void;
    /** true: GTA shows the cycle setWeatherCycle set instead of the server's weather; false (the default): the server's weather again. */
    setWeatherSyncActive(active: boolean): void;
    /** Shows (true) or hides (false) the mouse cursor; while it shows, keyboard and mouse go to the WebViews instead of GTA. Each resource keeps its own count: true adds one, false takes one away, so a resource that showed the cursor twice hides it with two calls. The cursor shows while any resource's count is above 0, and a resource that stops takes its count away. false at 0 warns "Cursor state can't go < 0" and changes nothing. It shows only while a WebView is visible or an RmlDocument takes the mouse (toggleRmlControls). */
    showCursor(state: boolean): void;
    /** Ends the server's loading screen (resource.toml `loadscreen`). With `loadscreen-manual-shutdown = true` the page stays after the player is in the game until this is called, 60 s at most; without it the page goes on entry by itself. */
    shutdownLoadingScreen(): void;
    StatName: typeof StatName;
    /** The local path of a file of that resource in the stream cache ("<cache>/<resourceName>/<path>"); "" before the cache folder is known or for an empty name. */
    streamCachePath(resourceName: string, path: string): string;
    /** The server URL of a stream file of that resource: its stream base ("/stream/<resourceName>/" when the server names none) plus path, through httpUrl. */
    streamUrl(resourceName: string, path: string): string;
    /** The SHA-256 of the text's UTF-8 bytes as 64 lowercase hex digits; anything else is turned into text first. */
    stringToSHA256(value: string): string;
    /** A PNG of the next frame in base64, with the WebViews over it. Needs Permission.ScreenCapture (the player is asked once) and rejects with "screen_capture_denied" without it; with gameOnly true it is takeScreenshotGameOnly() and needs none. Allowed calls wait for each other, one capture at a time. Also rejects when the player does not answer for 60 s, with a capture error, or 8 s after its own request goes out. */
    takeScreenshot(gameOnly?: boolean): Promise<string>;
    /** A PNG of the game's own next frame in base64, without the WebViews and overlays over the screen: needs no permission. A WebView in the world or on a game texture is in the picture, and an overlay another program draws in the game (Steam, Discord) can be. capture keeps a part of the frame and sets the size of the picture; a part outside the frame or a side outside 1..4096 rejects with a RangeError. Calls wait for each other, one capture at a time. Also rejects with a capture error, or 8 s after its own request goes out. */
    takeScreenshotGameOnly(capture?: FrameCapture): Promise<string>;
    TextAlign: typeof TextAlign;
    TextLabel: typeof TextLabel;
    TextLabelAlignment: typeof TextLabelAlignment;
    /** Starts a timer of that name ("default" by default) for timeEnd; the names are shared by every resource. */
    time(name?: string): void;
    /** Ends that timer, logs "<name>: <ms>ms" and returns the elapsed milliseconds; for a name that was not started it returns 0 and logs nothing. */
    timeEnd(name?: string): number;
    Timers: typeof Timers;
    /** false stops push-to-talk and gameControlsOnly Keybinds and, while a WebView is visible, takes keyboard and mouse from GTA; true gives them back. The state is kept per resource: the controls are on only while no resource has turned them off, so one resource's true does not undo another's false, and a resource that stops gives back what it turned off. A visible WebView with focus also turns them off; one that shows, hides or loses focus does not undo a script's false. */
    toggleGameControls(state: boolean): void;
    /** Sets the flag rmlControlsEnabled reads. While it is true and an RmlDocument is shown, RmlUi gets the mouse (showCursor shows the pointer) and, while one of its elements has the focus and no WebView does, the keyboard. true also turns the game controls off (toggleGameControls(false)); false turns them back on if this turned them off, and leaves controls a script turned off itself. */
    toggleRmlControls(state: boolean): void;
    /** false stops the push-to-talk key and voice activation from sending the microphone (Voice.toggleInput(true) still sends); true restores them. */
    toggleVoiceControls(enabled: boolean): void;
    /** Lets GTA unload a model by name or hash (SET_MODEL_AS_NO_LONGER_NEEDED). In the game a refused native call throws. */
    unloadModel(model: number | string): void;
    /** Releases a .ytyp request made by a resource or script. Returns false for permanent files, live objects or missing requests. A true result releases the request, but a map or interior can keep the file loaded. */
    unloadYtyp(path: string): boolean;
    /** Clip context: Varion records no clips, so it changes nothing; anything but an object throws a TypeError. */
    updateClipContext(context: Record<string, string>): void;
    Utils: typeof Utils;
    Vector2: typeof Vector2;
    Vector3: typeof Vector3;
    Vehicle: typeof Vehicle;
    VehicleIndicatorLights: typeof VehicleIndicatorLights;
    VehicleLockState: typeof VehicleLockState;
    /** Version of the running client. `sdkVersion` reports the same value. */
    version: string;
    VirtualEntity: typeof VirtualEntity;
    VirtualEntityGroup: typeof VirtualEntityGroup;
    Voice: typeof Voice;
    VoiceChannel: typeof VoiceChannel;
    VoiceConnectionState: typeof VoiceConnectionState;
    /** Requests a model and resolves its hash once loaded. Rejects on timeout, native lookup failure, or resource stop (code VARION_RESOURCE_STOPPED). */
    waitForModel(model: number | string, timeoutMs?: number): Promise<number>;
    /** The same function as logWarning: a line at warning level in the F8 console and the client's script log, under the calling resource's name. */
    warn(...args: unknown[]): void;
    WatermarkPosition: typeof WatermarkPosition;
    WeaponData: typeof WeaponData;
    WeaponObject: typeof WeaponObject;
    WebSocketClient: typeof WebSocketClient;
    WebSocketReadyState: typeof WebSocketReadyState;
    WebView: typeof WebView;
    Worker: typeof Worker;
    WorldObject: typeof WorldObject;
    /** Projects a point to screen pixels with depth in metres. Check `known` before drawing. Off-screen or unavailable points have x and y of −1. The browser runtime may use a snapshot or cached projection. `worldToScreenAsync` returns normalized coordinates. */
    worldToScreen(x: number, y: number, z: number): Vector3 & { readonly known: boolean };
    worldToScreen(point: Vector3Like): Vector3 & { readonly known: boolean };
    /** Projects a world point onto the screen (GET_SCREEN_COORD_FROM_WORLD_COORD): x and y as 0..1 of the screen with known true. A point off screen, or no answer within 150 ms, gives the centre {0.5, 0.5} with known false. The point may also be one object, { x, y, z }. */
    worldToScreenAsync(x: number, y: number, z: number): Promise<{ x: number; y: number; z: number; known: boolean }>;
    worldToScreenAsync(point: Vector3Like): Promise<{ x: number; y: number; z: number; known: boolean }>;
    /** Writes like `File.write` and resolves to `true`. Strings use UTF-8 by default. With `"base64"` a string is decoded into bytes or rejected with `invalid_data`. Buffers and views are written as raw bytes. Files under `resource:` are read-only. Requests time out after 8 seconds. */
    writeFile(path: string, data: string | ArrayBuffer | ArrayBufferView, encoding?: string): Promise<boolean>;
};

/** The type of the VARION API object. */
export type VarionApi = typeof varion;
export { varion };
export default varion;

// Resource scripts use the API as globals, without importing anything.
declare global {
    const varion: VarionApi;
}
