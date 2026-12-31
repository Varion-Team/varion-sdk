// Varion server API. Generated declarations. Local edits will be overwritten.

/** Anything with numeric x, y, z: a Vector3 or a plain object. */
export interface Vector3Like { x: number; y: number; z: number; }
/**
 * What the server measured about a hit, the last argument of weaponDamage. It comes from where the server
 * holds the shooter and the target and from the bullets the shooter's game reported; nothing is refused by
 * these numbers, the handler decides. Positions on the server lag behind the game by the players' ping, so a
 * moving player adds a few metres.
 */
export interface WeaponDamageShot {
    /** Metres from the shooter to the target. */
    readonly distance: number;
    /** Whether the shooter's game reported a bullet of this weapon in the 1.5 s before the hit. A blow and a thrown or launched weapon have none. */
    readonly bullet: boolean;
    /** Milliseconds from that bullet to the hit; 0 without a bullet. */
    readonly bulletAge: number;
    /** Metres from the shooter to where the bullet started, measured when the bullet came; 0 without a bullet. */
    readonly shooterToStart: number;
    /** Metres from the target to the bullet's path; 0 without a bullet. */
    readonly targetToPath: number;
}
/** RGBA colour; `a` defaults to 255. */
export interface RGBALike { r: number; g: number; b: number; a?: number; }
/** A snapshot of the running server settings. Changing it only affects the copy. */
export interface ServerConfig {
    name: string;
    host: string;
    port: number;
    httpPort: number;
    /** Maximum number of players. Use getPlayerCount() for the current count. */
    players: number;
    password: string;
    announce: boolean;
    gamemode: string;
    website: string;
    language: string;
    description: string;
    debug: boolean;
    playerConsole: "off" | "player" | "developer";
    connectionQueue: boolean;
    duplicatePlayers: number;
    maxClientScriptEventSize: number;
    maxClientScriptEventsPerSecond: number;
    maxClientRpcCallsPerSecond: number;
    maxClientScriptEventBytesPerSecond: number;
    maxServerScriptEventSize: number;
    allowUnknownRPCEvents: boolean;
    clientStreamSyncedMeta: boolean;
    resources: string[];
    modules: string[];
    tags: string[];
    channel: string;
    minClientBuild: number;
    requiredClientBuild: number;
    tickRate: number;
    useEarlyAuth: boolean;
    earlyAuthUrl: string;
    useCloudAuth: boolean;
    encryptTransport: boolean;
    streamingDistance: number;
    streamingTickRate: number;
    migrationDistance: number;
    migrationTickRate: number;
    colShapeTickRate: number;
    maxStreamedEntities: number;
    maxStreamingPlayers: number;
    maxStreamingVehicles: number;
    maxStreamingPeds: number;
    maxStreamingObjects: number;
    slowResourceThresholdMs: number;
    entityLockdown: EntityLockdownMode;
    [key: string]: unknown;
}
interface WorldObjectOptions {
    pos?: Vector3Like; x?: number; y?: number; z?: number;
    dimension?: number;
    [option: string]: any;
}
interface ColoredWorldObjectOptions extends WorldObjectOptions {
    color?: RGBALike;
    r?: number; g?: number; b?: number; a?: number;
}
export interface BlipOptions extends WorldObjectOptions {
    /** Use "radius" for a circle or "area" for a rectangle. Other values create a point. */
    kind?: string;
    radius?: number; width?: number; height?: number;
    sprite?: number; color?: number; scale?: number; shortRange?: boolean;
    name?: string; gxtName?: string;
    global?: boolean; targets?: readonly (Player | number)[];
    visible?: boolean; alpha?: number; display?: number; number?: number;
    sizeX?: number; sizeY?: number; heading?: number;
    priority?: number; category?: number;
    route?: boolean; routeColor?: RGBALike; secondaryColor?: RGBALike;
    routeR?: number; routeG?: number; routeB?: number; routeA?: number;
    secondaryR?: number; secondaryG?: number; secondaryB?: number; secondaryA?: number;
    flashes?: boolean; flashesAlternate?: boolean; flashTimer?: number; flashInterval?: number;
    bright?: boolean; showCone?: boolean; pulse?: boolean; asMissionCreator?: boolean;
    tickVisible?: boolean; headingIndicatorVisible?: boolean; outlineIndicatorVisible?: boolean;
    friendIndicatorVisible?: boolean; crewIndicatorVisible?: boolean;
    highDetail?: boolean; shrinked?: boolean; isFriendly?: boolean;
    attachedEntityId?: number; attachedNetObjectId?: number;
    fadeOpacity?: number; fadeDuration?: number; fadeSerial?: number;
}
export interface MarkerOptions extends ColoredWorldObjectOptions {
    type?: number; scale?: number | Vector3Like; streamingDistance?: number;
    scaleX?: number; scaleY?: number; scaleZ?: number;
    rot?: Vector3Like; rotX?: number; rotY?: number; rotZ?: number;
    dir?: Vector3Like; dirX?: number; dirY?: number; dirZ?: number;
    visible?: boolean; faceCamera?: boolean; global?: boolean;
    target?: Player | number | null; targetId?: number;
}
export interface CheckpointOptions extends ColoredWorldObjectOptions {
    type?: number; radius?: number; height?: number; streamingDistance?: number;
    visible?: boolean; playersOnly?: boolean;
}
export interface ColshapeOptions extends WorldObjectOptions {
    kind?: "sphere" | "box" | "cylinder" | "circle" | "rectangle" | "polygon";
    radius?: number; halfX?: number; halfY?: number; halfZ?: number;
    height?: number; minZ?: number; maxZ?: number;
    points?: ({ x: number; y: number } | number)[];
    playersOnly?: boolean;
}
export interface TextLabelOptions extends ColoredWorldObjectOptions {
    text?: string; scale?: number; font?: number; outline?: boolean;
}
/**
 * Result of a native vehicle command or a `NativePed` task.
 *
 * Owner response
 *
 * - `done` means GTA ran the command.
 * - `not-found` means the entity is missing or its ID was reused. `not-owner` means this client no longer controls it.
 * - `refused` means GTA rejected the command. `unsupported` and `busy` indicate an unavailable operation or a busy client.
 *
 * Server response
 *
 * - `queued` means the server is waiting for an owner, for earlier changes to finish, or will retry a property update.
 * - `no-answer` means no reply within 3 seconds. GTA may still apply the change.
 * - `full` means 64 one-off actions are already queued or in flight for this vehicle. A property update is never `full`: while it waits, a newer value of the same property replaces it.
 * - Other results are `gone`, `invalid`, `owner-left`, `not-sent` and `sent`.
 *
 * For property updates the server returns `queued` instead of `not-found`, `not-owner`, `busy`, `no-answer`, `owner-left` and `not-sent`. One-off actions such as `setPosition` and NPC tasks return the original result. The server does not retry them.
 */
export type NativeVehicleCommandOutcome = "done" | "not-found" | "not-owner" | "refused" | "unsupported" | "busy" | "queued" | "gone" | "invalid" | "no-answer" | "owner-left" | "not-sent" | "full" | "sent";
/**
 * Outcomes of `setDimension`, `setStreamingDistance`, `setStreamed`, `setNetOwner` and `resetNetOwner` for native vehicles and NPCs.
 * `done` confirms success. Other outcomes indicate a missing entity (`gone`), a pending owner (`waiting`), a player outside native sync (`not-native`), refusal (`refused`), invalid input (`invalid`) or no reply (`no-answer`).
 * After `setStreamed`, any outcome except `done` restores the previous value unless it has changed again.
 */
export type NativeEntityControlOutcome = "done" | "gone" | "waiting" | "not-native" | "refused" | "invalid" | "no-answer";
/**
 * Which cars, NPCs and objects a client may create: "inactive" all,
 * "no_dummy" all but map objects GTA networked, "relaxed" only GTA's own population (its random
 * ambient, parked, patrol, permanent and scenario vehicles and peds), "strict" none. Exploded map
 * objects pass every lockdown, parachutes too.
 */
export type EntityLockdownMode = "inactive" | "no_dummy" | "relaxed" | "strict";
/**
 * A train carriage's place in its train and the train's state (NativeVehicle.train), as the server
 * natives read its owner's CTrainGameStateDataNode. Carriages are NativeVehicles of vehicleType "train".
 */
export interface NativeTrainState {
    /** The engine of its train (the carriage itself for the engine); null while the server has none (GET_TRAIN_CARRIAGE_ENGINE). */
    readonly engine: NativeVehicle | null;
    readonly isEngine: boolean;
    /** 0 for the engine, then 1, 2 ... back along the train; -1 for none (GET_TRAIN_CARRIAGE_INDEX). */
    readonly carriageIndex: number;
    /** The carriage in front of this one; null for the engine (GET_TRAIN_FORWARD_CARRIAGE). */
    readonly forward: NativeVehicle | null;
    /** The carriage behind this one; null for the last (GET_TRAIN_BACKWARD_CARRIAGE). */
    readonly backward: NativeVehicle | null;
    /** The last carriage (IS_TRAIN_CABOOSE). */
    readonly caboose: boolean;
    /** GTA's track: 0 the main line, 3 the metro ...; -1 none yet (GET_TRAIN_TRACK_INDEX). */
    readonly track: number;
    /** Its train config in trains.xml (the variation of CREATE_MISSION_TRAIN); -1 none. */
    readonly config: number;
    /** 0 moving, 1 slowing down, 2 doors opening, 3 stopped, 4 doors closing, 5 before departing (GET_TRAIN_STATE). */
    readonly state: number;
    /** m/s (GET_TRAIN_CRUISE_SPEED). */
    readonly cruiseSpeed: number;
    /** m/s, as its owner's GTA last wrote it. */
    readonly speed: number;
    /** GET_TRAIN_DIRECTION. */
    readonly direction: boolean;
    /** DOES_TRAIN_STOP_AT_STATIONS. */
    readonly stopsAtStations: boolean;
    /** The engine first, then each carriage behind it by index. */
    readonly carriages: NativeVehicle[];
}
/** A client's new car, NPC or object in entityCreating, before anybody else gets it. */
export interface EntityCreatingInfo {
    /** "vehicle", "ped" or "object" (doors and pickups too). */
    readonly type: "vehicle" | "ped" | "object";
    /** Its network id (GTA object id), as NativeVehicle.netId. */
    readonly netId: number;
    /** GTA's entity type number (NetObjEntityType: 0 automobile, 5 object, 6 ped). */
    readonly entityType: number;
    /** The player whose client created it and owns it. */
    readonly owner: Player;
    readonly model: number;
    /** The owner's dimension. */
    readonly dimension: number;
    /** GTA's population type (ePopType: 1-5 GTA's own population, 7 a script's), null for objects. */
    readonly population: number | null;
    readonly pos: Vector3;
}
/** Handler of event E: typed for the documented events and the keys of ICustomEmitEvent, any arguments for the rest. */
export type VarionEventHandler<E extends string> =
    E extends keyof VarionEvents ? VarionEvents[E] :
    E extends keyof ICustomEmitEvent ? ICustomEmitEvent[E] : (...args: any[]) => void;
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
    interface ICustomVoiceChannelMeta {}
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
export interface IServerEvent extends VarionEvents {}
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
/** A fire of startFire. */
export interface IFireInfo { pos: Vector3; weapon: number; }
/** Seat -> player (Vehicle.passengers). */
export interface IVehiclePassenger { [seat: number]: Player; }
/** A clothing component (Player.getClothes). */
export interface ICloth { drawable: number; texture: number; palette: number; }
/** A DLC clothing component (Player.getDlcClothes). */
export interface IDlcCloth { drawable: number; texture: number; palette: number; dlc: number; }
/** A prop (Player.getProp). */
export interface IProp { drawable: number; texture: number; }
/** A DLC prop (Player.getDlcProp). */
export interface IDlcProp { drawable: number; texture: number; dlc: number; }
/** A head overlay (Player.getHeadOverlay). */
export interface IHeadOverlay { index: number; opacity: number; colorType: number; colorIndex: number; secondColorIndex: number; }
/** Head blend ids and mixes (Player.getHeadBlendData). */
export interface IHeadBlendData {
    shapeFirstID: number; shapeSecondID: number; shapeThirdID: number;
    skinFirstID: number; skinSecondID: number; skinThirdID: number;
    shapeMix: number; skinMix: number; thirdMix: number;
}
/** A bone of a model. */
export interface IBoneInfo { readonly id: number; readonly index: number; readonly name: string; }
/** getVehicleModelInfoByHash. */
export interface IVehicleModel {
    readonly modelHash: number; readonly title: string; readonly type: number; readonly wheelsCount: number;
    readonly hasArmoredWindows: boolean; readonly primaryColor: number; readonly secondaryColor: number;
    readonly pearlColor: number; readonly wheelsColor: number; readonly interiorColor: number;
    readonly dashboardColor: number; readonly hasAutoAttachTrailer: boolean;
    readonly availableModkits: readonly [boolean, boolean];
    hasExtra(extraId: number): boolean; hasDefaultExtra(extraId: number): boolean;
    readonly bones: ReadonlyArray<IBoneInfo>; readonly canAttachCars: boolean; readonly handlingNameHash: number;
}
/** getPedModelInfoByHash, PedModelInfo.get. */
export interface IPedModel {
    readonly hash: number; readonly name: string; readonly type: string; readonly dlcName: string;
    readonly defaultUnarmedWeapon: string; readonly movementClipSet: string; readonly bones: ReadonlyArray<IBoneInfo>;
}
/** getWeaponModelInfoByHash. */
export interface IWeaponModel {
    readonly hash: number; readonly name: string; readonly modelName: string; readonly modelHash: number;
    readonly ammoTypeHash: number; readonly ammoType: string; readonly ammoModelName: string; readonly ammoModelHash: number;
    readonly defaultMaxAmmoMp: number; readonly skillAbove50MaxAmmoMp: number; readonly maxSkillMaxAmmoMp: number;
    readonly bonusMaxAmmoMp: number; readonly damageType: string;
}
/** Player.getAmmoFlags. */
export interface IAmmoFlags { infiniteAmmo: boolean; addSmokeOnExplosion: boolean; fuse: boolean; fixedAfterExplosion: boolean; }
/** A tattoo (Player.getDecorations). The count is the number of copies of this decoration. */
export interface IDecoration { collection: number; overlay: number; count: number; }
/** A weapon a player has (Player.weapons); ammo is Varion's own field. */
export interface IWeapon { hash: number; ammo: number; tintIndex: number; components: number[]; }
/** A command of the F8 console: its name as typed, and what the console says of it while a player types. */
export interface ConsoleCommandOptions {
    name: string;
    /** Shown after the name while it is typed: "<model>", "[player]". */
    arguments?: string;
    description?: string;
    /** "everyone" (the default), or "developer": only for a player who has the developer's console. */
    access?: "everyone" | "developer";
}
/**
 * The terms a sold resource runs under: what its buyer has from the platform. The server renews them every
 * ten minutes; when the right ends the resource is stopped, and started again when the right is back.
 */
export interface ResourceLicense {
    /** The resource's name on the platform. */
    readonly resource: string;
    /** The version that runs. */
    readonly version: string;
    /** The newest version this right reaches; it loads when the server starts next. */
    readonly latest: string;
    /** The plan's id as the author named it; "free" for a free resource. */
    readonly plan: string;
    /** True for a trial. */
    readonly trial: boolean;
    /** True when the buyer is let into beta versions. */
    readonly beta: boolean;
    /** How many servers the right covers. */
    readonly servers: number;
    /** When the right ends; null for one without an end. */
    readonly until: Date | null;
    /** Until when new versions reach this right; null for always. */
    readonly updatesUntil: Date | null;
    /** Whole days left, rounded up; null for a right without an end. */
    readonly daysLeft: number | null;
    /** The fields the author set for the plan and for this buyer, as a copy. */
    readonly fields: Record<string, string | number | boolean>;
    /** A field's value, or the fallback when the terms do not have it. */
    get<T extends string | number | boolean>(key: string, fallback?: T): string | number | boolean | T | undefined;
    /** True when the field is exactly true: a feature the plan turns on. */
    has(key: string): boolean;
    /** A numeric field, or the fallback (Infinity unless given) when it is not a number: a limit of the plan. */
    limit(key: string, fallback?: number): number;
    /** A copy of a data file of the package by its path in it (a Node Buffer); null when the package has no such file. */
    file(path: string): Uint8Array | null;
    /** Calls the handler when the platform changes the terms (another plan, a new term, a new version out). */
    on(event: "change", handler: (license: ResourceLicense) => void): this;
    off(event: "change", handler: (license: ResourceLicense) => void): this;
}
export interface VarionEventHandle { destroy(): void; }
export interface VarionTimer {
    readonly id: number;
    destroy(): void;
}
export interface WorldDateTime { year: number; month: number; day: number; hour: number; minute: number; second?: number; }
export interface WorldClock extends WorldDateTime { second: number; millisecond: number; clockRate: number; }

export const AmmoSpecialType: {
    readonly "0": "None";
    readonly "1": "ArmorPiercing";
    readonly "2": "Explosive";
    readonly "3": "FullMetalJacket";
    readonly "4": "HollowPoint";
    readonly "5": "Incendiary";
    readonly "6": "Tracer";
    readonly ArmorPiercing: 1;
    readonly Explosive: 2;
    readonly FullMetalJacket: 3;
    readonly HollowPoint: 4;
    readonly Incendiary: 5;
    readonly None: 0;
    readonly Tracer: 6;
};

export class AreaBlip {
    /** Creates an area blip, a rectangle of `width` × `height` metres around x, y, z, in dimension 0. Every player there sees it; with `global` false (default true) only the players added with `addTarget` do. */
    constructor(x: number, y: number, z: number, width: number, height: number, global?: boolean);
    /** Every valid area blip of every resource; a new array on each read. A blip whose kind blipType changes moves to that class's list. */
    static readonly all: AreaBlip[];
    /** How many valid area blips there are now. */
    static readonly count: number;
    /** The valid area blip with that id; null for none or for a blip of another kind. */
    static getByID(id: number): AreaBlip | null;
    /** Adds a player to its targets (they get it while isGlobal is false) and re-sends the blip; nothing happens for one already there. Throws a TypeError for a player who is not connected. */
    addTarget(player: Player): void;
    /** Opacity 0..255, 255 by default; truncated to an integer, and clients clamp it to 0..255. After fade it reads the opacity faded to. */
    alpha: number;
    /** SET_BLIP_AS_MISSION_CREATOR_BLIP; false by default. */
    asMissionCreator: boolean;
    /** Copies the entity’s current position once. Moving the entity later leaves this blip in place. Set `null` to detach. A native vehicle or ped needs a positive `netId`. Invalid entities and `VirtualEntity` throw `TypeError`. */
    attachedTo: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | null;
    /** BlipType.Area (11). Assigning Destination (4) makes it a point blip (detached) and Radius (7) a radius blip (100 m where it has no radius); the object becomes a PointBlip or RadiusBlip. Any other type throws a RangeError. Its size follows the new kind: scale for a point or radius blip, width and height for an area. */
    blipType: number;
    /** SET_BLIP_BRIGHT; false by default. */
    bright: boolean;
    /** SET_BLIP_CATEGORY, 0 by default. Truncated to an integer. */
    category: number;
    /** Colour index, as BlipColor; 0 by default. The cone (showCone) uses it too, and so does the route while routeColor is black. Truncated to an integer. */
    color: number;
    /** SHOW_CREW_INDICATOR_ON_BLIP; false by default. */
    crewIndicatorVisible: boolean;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Clients show it to players whose dimension sees it: in this dimension, 0 by default; in every one at -2147483648; and at 0 also to players in a negative dimension. The blip still reaches its players in other dimensions, hidden. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** Display mode (SET_BLIP_DISPLAY), 4 by default; clients use 0 while visible is false. Truncated to an integer. */
    display: number;
    /** Fades it on clients to opacity 0..255 (truncated and clamped) over duration milliseconds (SET_BLIP_FADE); a negative duration is 0. The fade runs once: alpha then reads that opacity, and a later change shows the blip at it (a change during the fade ends it there). */
    fade(opacity: number, duration: number): void;
    /** SET_BLIP_FLASHES; false by default. */
    flashes: boolean;
    /** SET_BLIP_FLASHES_ALTERNATE; false by default. */
    flashesAlternate: boolean;
    /** SET_BLIP_FLASH_INTERVAL in milliseconds, 0 by default. Truncated to an integer. */
    flashInterval: number;
    /** SET_BLIP_FLASH_TIMER in milliseconds, 0 by default. Truncated to an integer. */
    flashTimer: number;
    /** SHOW_FRIEND_INDICATOR_ON_BLIP; false by default. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** GXT label of the name (SET_BLIP_NAME_FROM_TEXT_FILE), used while name is empty; '' by default. Assigning converts to text, null gives ''. */
    gxtName: string;
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees, 0 by default; NaN is 0. */
    heading: number;
    /** SHOW_HEADING_INDICATOR_ON_BLIP; false by default. */
    headingIndicatorVisible: boolean;
    /** Height of the area (along y) in metres (ADD_BLIP_FOR_AREA), 100 when not given at creation. It sets size too, so clients draw the area at the new height; NaN is 0. */
    get height(): number | undefined;
    set height(value: number);
    /** SET_BLIP_HIGH_DETAIL; false by default. */
    highDetail: boolean;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Whether attachedTo names an entity: false once that entity is gone. Clients do not attach an area blip. */
    readonly isAttached: boolean;
    /** SET_BLIP_AS_FRIENDLY; false by default. */
    isFriendly: boolean;
    /** True (the default): every player gets it; false: only its targets. Assigning re-sends it, and players who no longer get it lose it. */
    isGlobal: boolean;
    /** Always "blip". */
    readonly kind: "blip";
    /** Name shown for it on the map; undefined until set. It wins over gxtName. Assigning converts to text, null or '' clears it; quotes, backslashes and line breaks reach the clients as they are. */
    get name(): string | undefined;
    set name(value: string);
    /** Number shown on it (SHOW_NUMBER_ON_BLIP), at most 99; a negative one hides it, -1 by default. Truncated to an integer. */
    number: number;
    /** SHOW_OUTLINE_INDICATOR_ON_BLIP; false by default. */
    outlineIndicatorVisible: boolean;
    /** Centre of the area. Assigning moves it for every player who gets the blip; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, 0 by default. Truncated to an integer. */
    priority: number;
    /** PULSE_BLIP each time a client creates the blip: when it arrives and after every change to it; false by default. */
    pulse: boolean;
    /** Not used by an area blip: kept to read only, undefined until given, and assigning sends nothing; it becomes the radius when blipType makes the blip a radius blip. */
    get radius(): number | undefined;
    set radius(value: number);
    /** Removes a player from its targets and re-sends the blip; anything not among them is ignored. A player who leaves is removed from every blip. */
    removeTarget(player: Player): void;
    /** GPS route to it (SET_BLIP_ROUTE); false by default. */
    route: boolean;
    /** Colour of its route: clients take the HUD colour nearest to r, g, b (black, the default: the blip's colour; alpha is not used). Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get routeColor(): RGBA;
    set routeColor(value: RGBALike | number);
    /** SET_BLIP_SCALE, 1 by default; NaN is 0. Not used by an area blip, which clients draw at its width and height: assigning only keeps it and sends nothing; it sets size when blipType makes the blip a point or radius blip. */
    scale: number;
    /** SET_BLIP_SECONDARY_COLOUR with r, g, b (alpha is not used); black by default. Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get secondaryColor(): RGBA;
    set secondaryColor(value: RGBALike | number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta>): void;
    /** Sends each key to blip recipients, including later viewers. Hidden blips receive pending data when shown. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Short-range blip (SET_BLIP_AS_SHORT_RANGE); false by default. */
    shortRange: boolean;
    /** A cone in the blip's colour (SET_BLIP_SHOW_CONE); false by default. */
    showCone: boolean;
    /** Drawn small at the edge of the minimap (SET_BLIP_AS_MINIMAL_ON_EDGE); false by default. */
    shrinked: boolean;
    /** The area's width and height as clients draw it (SET_BLIP_SCALE_2D, applied after the area is made): width and height set it, and assigning sets them. Takes { x, y }; a missing or non-numeric component is 0. */
    get size(): Vector2;
    set size(value: { x: number; y: number });
    /** Icon, as BlipSprite; 1 by default. Truncated to an integer. */
    sprite: number;
    /** The connected players among its targets: while isGlobal is false only they get it. A new array on each read. */
    readonly targets: Player[];
    /** A tick on the blip (SHOW_TICK_ON_BLIP); false by default. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4); the GTA blip type is blipType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
    /** False hides it on clients (SET_BLIP_DISPLAY 0) without removing it; true by default. */
    visible: boolean;
    /** Width of the area (along x) in metres (ADD_BLIP_FOR_AREA), 100 when not given at creation. It sets size too, so clients draw the area at the new width; NaN is 0. */
    get width(): number | undefined;
    set width(value: number);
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

export class BaseObject {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every valid object of the API: players, old-path vehicles, peds, objects and virtual entities, blips, markers, colshapes, checkpoints, text labels, voice channels, virtual entity groups, then native vehicles and NPCs. A new array on each read. */
    static readonly all: BaseObject[];
    /** How many objects BaseObject.all holds now. */
    static readonly count: number;
    /** With a BaseObjectType and an id, that object of that type; with an id alone, the player, old-path entity or native vehicle or NPC of that id (blips, markers, colshapes and the rest need the type). Null for none, one destroyed or being destroyed, or a non-integer id. */
    static getByID(type: number, id: number): BaseObject | null;
    static getByID(id: number): BaseObject | null;
    /** Removes the key from this host's own metadata: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key and notifies recipients. Fires `syncedMetaChange` with `undefined` and returns `true`. Returns `false` if absent. Check `valid` before access. */
    deleteSyncedMeta(key: string): boolean;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K>;
    /** The keys of this host's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** Whether this host's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key, as this host keeps them. */
    hasSyncedMeta(key: string): boolean;
    /** Players, vehicles, NPCs and objects never share a number, and a removed one's number may be given again; native vehicles and NPCs have theirs from 65536. Blips, markers, colshapes, checkpoints and text labels share a counter of their own, voice channels another. */
    readonly id: number;
    /** Its kind by name; native vehicles and NPCs read "vehicle" and "ped". "entity" only while the server has not named an entity's kind yet. */
    readonly kind: "player" | "vehicle" | "ped" | "object" | "virtualEntity" | "blip" | "marker" | "colshape" | "checkpoint" | "textlabel" | "voiceChannel" | "virtualEntityGroup" | "entity";
    /** Sets server-only data by key or object. Fires `metaChange` when `Object.is` reports a change. Keys become strings. Plain objects, arrays, vectors and colours are copied. Entities and functions keep their identity. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta>): void;
    /** Fires `syncedMetaChange` on change. Recipients depend on the object. Virtual groups send to every client. Voice channels keep these keys on the server. For private data use `setMeta`. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Its BaseObjectType: Player 0, Vehicle 1, Ped 2, Object 3, Blip 4, VoiceChannel 6, Colshape 7, Checkpoint 8, VirtualEntity 20, VirtualEntityGroup 21, Marker 22, TextLabel 23; -1 while the server has not named an entity's kind. */
    readonly type: number;
    /** Check this flag before using an object. Removal sets it to `false`. For asynchronous removal, wait for `destroy()` to finish. A refusal can make the object valid again. */
    readonly valid: boolean;
}

export const BaseObjectFilterType: {
    readonly Object: 8;
    readonly Ped: 4;
    readonly Player: 1;
    readonly Vehicle: 2;
    readonly VirtualEntity: 16;
};

export const BaseObjectType: {
    readonly "0": "Player";
    readonly "1": "Vehicle";
    readonly "10": "HttpClient";
    readonly "11": "Audio";
    readonly "12": "AudioOutput";
    readonly "13": "AudioOutputWorld";
    readonly "14": "AudioOutputAttached";
    readonly "15": "AudioOutputFrontend";
    readonly "16": "RmlElement";
    readonly "17": "RmlDocument";
    readonly "18": "LocalPlayer";
    readonly "19": "LocalObject";
    readonly "2": "Ped";
    readonly "20": "VirtualEntity";
    readonly "21": "VirtualEntityGroup";
    readonly "22": "Marker";
    readonly "23": "TextLabel";
    readonly "24": "LocalPed";
    readonly "25": "LocalVehicle";
    readonly "26": "AudioFilter";
    readonly "27": "ConnectionInfo";
    readonly "28": "CustomTexture";
    readonly "29": "Font";
    readonly "3": "Object";
    readonly "30": "Size";
    readonly "4": "Blip";
    readonly "5": "WebView";
    readonly "6": "VoiceChannel";
    readonly "7": "Colshape";
    readonly "8": "Checkpoint";
    readonly "9": "WebSocketClient";
    readonly Audio: 11;
    readonly AudioFilter: 26;
    readonly AudioOutput: 12;
    readonly AudioOutputAttached: 14;
    readonly AudioOutputFrontend: 15;
    readonly AudioOutputWorld: 13;
    readonly Blip: 4;
    readonly Checkpoint: 8;
    readonly Colshape: 7;
    readonly ConnectionInfo: 27;
    readonly CustomTexture: 28;
    readonly Font: 29;
    readonly HttpClient: 10;
    readonly LocalObject: 19;
    readonly LocalPed: 24;
    readonly LocalPlayer: 18;
    readonly LocalVehicle: 25;
    readonly Marker: 22;
    readonly Object: 3;
    readonly Ped: 2;
    readonly Player: 0;
    readonly RmlDocument: 17;
    readonly RmlElement: 16;
    readonly Size: 30;
    readonly TextLabel: 23;
    readonly Vehicle: 1;
    readonly VirtualEntity: 20;
    readonly VirtualEntityGroup: 21;
    readonly VoiceChannel: 6;
    readonly WebSocketClient: 9;
    readonly WebView: 5;
};

export const Benefit: {
    readonly "0": "None";
    readonly "1": "CloudAuth";
    readonly CloudAuth: 1;
    readonly None: 0;
};

export class Blip {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every valid blip of every resource, point, radius and area alike; a new array on each read. */
    static readonly all: Blip[];
    /** How many blips Blip.all holds now. */
    static readonly count: number;
    /** The valid blip with that id, of any kind; null for none. */
    static getByID(id: number): Blip | null;
    /** Adds a player to its targets (they get it while isGlobal is false) and re-sends the blip; nothing happens for one already there. Throws a TypeError for a player who is not connected. */
    addTarget(player: Player): void;
    /** Opacity 0..255, 255 by default; truncated to an integer, and clients clamp it to 0..255. After fade it reads the opacity faded to. */
    alpha: number;
    /** SET_BLIP_AS_MISSION_CREATOR_BLIP; false by default. */
    asMissionCreator: boolean;
    /** A point blip follows a loaded entity. Area and radius blips copy its position once. Set `null` to detach. A native vehicle or ped needs a positive `netId`. Invalid entities and `VirtualEntity` throw `TypeError`. */
    attachedTo: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | null;
    /** GTA's blip type, as BlipType: Radius (7) and Area (11) by the kind, Vehicle (1), Ped (2) and Object (3) by what it is attached to, else Destination (4). Assigning Destination, Radius or Area makes it that kind where it is (the class follows; a radius or area without a size gets 100 m; a destination is detached); any other type throws a RangeError unless the blip already has it. */
    blipType: number;
    /** SET_BLIP_BRIGHT; false by default. */
    bright: boolean;
    /** SET_BLIP_CATEGORY, 0 by default. Truncated to an integer. */
    category: number;
    /** Colour index, as BlipColor; 0 by default. The cone (showCone) uses it too, and so does the route while routeColor is black. Truncated to an integer. */
    color: number;
    /** SHOW_CREW_INDICATOR_ON_BLIP; false by default. */
    crewIndicatorVisible: boolean;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Clients show it to players whose dimension sees it: in this dimension, 0 by default; in every one at -2147483648; and at 0 also to players in a negative dimension. The blip still reaches its players in other dimensions, hidden. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** Display mode (SET_BLIP_DISPLAY), 4 by default; clients use 0 while visible is false. Truncated to an integer. */
    display: number;
    /** Fades it on clients to opacity 0..255 (truncated and clamped) over duration milliseconds (SET_BLIP_FADE); a negative duration is 0. The fade runs once: alpha then reads that opacity, and a later change shows the blip at it (a change during the fade ends it there). */
    fade(opacity: number, duration: number): void;
    /** SET_BLIP_FLASHES; false by default. */
    flashes: boolean;
    /** SET_BLIP_FLASHES_ALTERNATE; false by default. */
    flashesAlternate: boolean;
    /** SET_BLIP_FLASH_INTERVAL in milliseconds, 0 by default. Truncated to an integer. */
    flashInterval: number;
    /** SET_BLIP_FLASH_TIMER in milliseconds, 0 by default. Truncated to an integer. */
    flashTimer: number;
    /** SHOW_FRIEND_INDICATOR_ON_BLIP; false by default. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** GXT label of the name (SET_BLIP_NAME_FROM_TEXT_FILE), used while name is empty; '' by default. Assigning converts to text, null gives ''. */
    gxtName: string;
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees, 0 by default; NaN is 0. */
    heading: number;
    /** SHOW_HEADING_INDICATOR_ON_BLIP; false by default. */
    headingIndicatorVisible: boolean;
    /** Height (along y) in metres of an area blip (ADD_BLIP_FOR_AREA), 100 for an area made without one; it sets the area's size. Point and radius blips do not use it: undefined until given there, and assigning sends nothing. */
    get height(): number | undefined;
    set height(value: number);
    /** SET_BLIP_HIGH_DETAIL; false by default. */
    highDetail: boolean;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Whether attachedTo names an entity: false once that entity is gone. */
    readonly isAttached: boolean;
    /** SET_BLIP_AS_FRIENDLY; false by default. */
    isFriendly: boolean;
    /** True (the default): every player gets it; false: only its targets. Assigning re-sends it, and players who no longer get it lose it. */
    isGlobal: boolean;
    /** Always "blip". */
    readonly kind: "blip";
    /** The blip's name on the map, '' by default. */
    get name(): string | undefined;
    set name(value: string);
    /** Number shown on it (SHOW_NUMBER_ON_BLIP), at most 99; a negative one hides it, -1 by default. Truncated to an integer. */
    number: number;
    /** SHOW_OUTLINE_INDICATOR_ON_BLIP; false by default. */
    outlineIndicatorVisible: boolean;
    /** Where it is (for an attached point blip, where its entity was when attached, and once that entity is gone where it was last seen). Assigning moves it for every player who gets the blip; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, 0 by default. Truncated to an integer. */
    priority: number;
    /** PULSE_BLIP each time a client creates the blip: when it arrives and after every change to it; false by default. */
    pulse: boolean;
    /** Radius in metres of a radius blip (ADD_BLIP_FOR_RADIUS); clients use 50 for a radius blip made without one (it reads undefined then). Point and area blips do not use it: there assigning sends nothing. */
    get radius(): number | undefined;
    set radius(value: number);
    /** Removes a player from its targets and re-sends the blip; anything not among them is ignored. A player who leaves is removed from every blip. */
    removeTarget(player: Player): void;
    /** GPS route to it (SET_BLIP_ROUTE); false by default. */
    route: boolean;
    /** Colour of its route: clients take the HUD colour nearest to r, g, b (black, the default: the blip's colour; alpha is not used). Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get routeColor(): RGBA;
    set routeColor(value: RGBALike | number);
    /** The drawn size's x (size.x); assigning sets a point or radius blip's size to it. */
    scale: number;
    /** SET_BLIP_SECONDARY_COLOUR with r, g, b (alpha is not used); black by default. Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get secondaryColor(): RGBA;
    set secondaryColor(value: RGBALike | number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta>): void;
    /** Sends each key to blip recipients, including later viewers. Hidden blips receive pending data when shown. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Short-range blip (SET_BLIP_AS_SHORT_RANGE); false by default. */
    shortRange: boolean;
    /** A cone in the blip's colour (SET_BLIP_SHOW_CONE); false by default. */
    showCone: boolean;
    /** Drawn small at the edge of the minimap (SET_BLIP_AS_MINIMAL_ON_EDGE); false by default. */
    shrinked: boolean;
    /** SET_BLIP_SCALE_2D, which clients apply last: on a point or radius blip scale sets it on both axes; on an area it is the width and height, which set it and which assigning sets. Assigning takes { x, y }; a missing or non-numeric component is 0. */
    get size(): Vector2;
    set size(value: { x: number; y: number });
    /** Icon, as BlipSprite; 1 by default. Truncated to an integer. */
    sprite: number;
    /** The connected players among its targets: while isGlobal is false only they get it. A new array on each read. */
    readonly targets: Player[];
    /** A tick on the blip (SHOW_TICK_ON_BLIP); false by default. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4); the GTA blip type is blipType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
    /** False hides it on clients (SET_BLIP_DISPLAY 0) without removing it; true by default. */
    visible: boolean;
    /** Width (along x) in metres of an area blip (ADD_BLIP_FOR_AREA), 100 for an area made without one; it sets the area's size. Point and radius blips do not use it: undefined until given there, and assigning sends nothing. */
    get width(): number | undefined;
    set width(value: number);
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
    readonly "1": "Vehicle";
    readonly "11": "Area";
    readonly "12": "Gallery";
    readonly "13": "PickupObject";
    readonly "2": "Ped";
    readonly "3": "Object";
    readonly "4": "Destination";
    readonly "5": "Cont";
    readonly "6": "PickupUnk";
    readonly "7": "Radius";
    readonly "8": "Pickup";
    readonly "9": "Cop";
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
    readonly "-1": "Unknown";
    readonly "0": "Pelvis";
    readonly "1": "LeftHip";
    readonly "10": "UnderNeck";
    readonly "11": "LeftShoulder";
    readonly "12": "LeftUpperArm";
    readonly "13": "LeftElbow";
    readonly "14": "LeftWrist";
    readonly "15": "RightShoulder";
    readonly "16": "RightUpperArm";
    readonly "17": "RightElbow";
    readonly "18": "RightWrist";
    readonly "19": "Neck";
    readonly "2": "LeftLeg";
    readonly "20": "Head";
    readonly "3": "LeftFoot";
    readonly "4": "RightHip";
    readonly "5": "RightLeg";
    readonly "6": "RightFoot";
    readonly "7": "LowerTorso";
    readonly "8": "UpperTorso";
    readonly "9": "Chest";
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
    /** Creates a checkpoint in dimension 0 that clients draw as GTA's own checkpoint of its type (CREATE_CHECKPOINT); a player entering or leaving it raises `entityEnterColshape`/`entityLeaveColshape`. Defaults: radius 2, height 1, colour 255, 200, 0, 180 (also when the numbers form leaves out r, g, b and a; alpha 255 for a colour without `a`), streaming distance 0, which means any distance. */
    constructor(type: number, pos: Vector3Like, radius?: number, height?: number, color?: RGBALike, streamingDistance?: number);
    constructor(type: number, x: number, y: number, z: number, radius?: number, height?: number, r?: number, g?: number, b?: number, a?: number, streamingDistance?: number);
    /** Every valid checkpoint of every resource; a new array on each read. */
    static readonly all: Checkpoint[];
    /** How many checkpoints Checkpoint.all holds now. */
    static readonly count: number;
    /** The valid checkpoint with that id; null for none. */
    static getByID(id: number): Checkpoint | null;
    /** GTA's checkpoint type, as CheckpointType; 0 by default; truncated to an integer. Clients draw the checkpoint as GTA's own of this type (CREATE_CHECKPOINT); a change makes it again. */
    checkpointType: number;
    /** Colour clients draw it in, RGBA(255, 200, 0, 180) by default. Assigning takes { r, g, b, a }; each component is rounded and kept to 0..255, as clients take it, and a missing alpha is 255. */
    get color(): RGBA;
    set color(value: RGBALike);
    /** ColShapeType.CheckpointCylinder (5). */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Deletes the key here and on clients receiving this checkpoint. Fires `streamSyncedMetaChange` with `undefined` and returns `true`. Returns `false` if absent. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Players inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Players in this dimension enter it and see it, 0 by default (one in a negative dimension also enters a checkpoint in dimension 0); -2147483648 works in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomCheckpointMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setStreamSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomCheckpointStreamSyncedMeta, K>;
    /** The keys setStreamSyncedMeta stored. */
    getStreamSyncedMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Height in metres above pos.z, 1 by default; NaN is 0. */
    height: number;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is within radius of pos on x and y and between pos.z and pos.z + height; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "checkpoint", though a checkpoint is a Colshape too. */
    readonly kind: "checkpoint";
    /** Highest corner of its bounds: pos plus radius on x and y, at pos.z + height. */
    readonly max: Vector3;
    /** Its top, pos.z + height. Assigning moves the top and keeps the bottom: height follows, at least 0; NaN is 0. */
    maxZ: number;
    /** Lowest corner of its bounds: pos minus radius on x and y, at pos.z. */
    readonly min: Vector3;
    /** Its bottom, pos.z. Assigning moves the bottom and keeps the top: height follows (0 when the bottom goes above the top); NaN is 0. */
    minZ: number;
    /** Restricts area events to players when true. Defaults to false. */
    playersOnly: boolean;
    /** Always []: a checkpoint is a cylinder. */
    readonly points: Vector2[];
    /** Centre of its base. Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Radius in metres, 2 by default: a player within it on x and y, between pos.z and pos.z + height, is inside; clients draw it 2 × radius wide. NaN is 0. */
    radius: number;
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomCheckpointMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomCheckpointMeta>): void;
    /** A spawned player receives this data while the server shows the checkpoint in their dimension and streaming range. Leaving clears the data and returning restores current values. A change fires `streamSyncedMetaChange`. Keys outside 1–256 UTF-8 bytes and unsupported values throw `TypeError`, JSON values over 512 KiB `RangeError`. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomCheckpointStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomCheckpointStreamSyncedMeta>): void;
    /** Sends each key to all players, including late joiners. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Distance in metres within which clients draw it; 0 (the default) draws it at any distance. Set at creation only; entering does not depend on it. */
    readonly streamingDistance: number;
    /** BaseObjectType.Checkpoint (8); the GTA checkpoint type is checkpointType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
    /** Whether clients draw it, true by default; a hidden checkpoint still reports players entering and leaving. */
    visible: boolean;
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

export const CloudAuthResult: {
    readonly "0": "Success";
    readonly "1": "NoBenefit";
    readonly "2": "VerifyFailed";
    readonly NoBenefit: 1;
    readonly Success: 0;
    readonly VerifyFailed: 2;
};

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
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every valid colshape of every resource and kind (checkpoints are not in it); a new array on each read. */
    static readonly all: Colshape[];
    /** How many colshapes Colshape.all holds now. */
    static readonly count: number;
    /** The valid colshape with that id, of any kind; null for none (a checkpoint's id gives null). */
    static getByID(id: number): Colshape | null;
    /** The shape, as ColShapeType: Sphere 0, Cylinder 1, Circle 2, Cuboid 3 (boxes and cuboids), Rectangle 4, Polygon 6. */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** A cylinder's height; undefined for every other kind. */
    height: number | undefined;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is inside the shape, as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** "colshape"; "checkpoint" on a checkpoint, which is a Colshape too (entityEnterColshape and entityLeaveColshape name it). */
    readonly kind: "colshape" | "checkpoint";
    /** A box's highest corner (Vector3) or a rectangle's (Vector2); undefined for every other kind. */
    readonly max: Vector3 | Vector2 | undefined;
    /** Upper height bound of a polygon, 2 by default. Other shapes return undefined and assigning has no effect on their geometry. Assigning NaN sets 0 on a polygon. */
    get maxZ(): number | undefined;
    set maxZ(value: number);
    /** A box's lowest corner (Vector3) or a rectangle's (Vector2); undefined for every other kind. */
    readonly min: Vector3 | Vector2 | undefined;
    /** Lower height bound of a polygon, 0 by default. Other shapes return undefined and assigning has no effect on their geometry. Assigning NaN sets 0 on a polygon. */
    get minZ(): number | undefined;
    set minZ(value: number);
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** A polygon's corners as Vector2; undefined for every other kind. */
    readonly points: Vector2[] | undefined;
    /** Centre of the shape (the base of a cylinder; z does not count for circles and rectangles). Assigning moves it, a polygon together with its corners, minZ and maxZ; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** The radius of a sphere, cylinder or circle; undefined for every other kind. */
    radius: number | undefined;
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export class ColshapeBox {
    /** Creates a box colshape centred at x, y, z with half-sizes `halfX`, `halfY`, `halfZ` (1 by default), in dimension 0. The server checks players, vehicles, peds and objects in it and raises `entityEnterColshape`/`entityLeaveColshape`. */
    constructor(x: number, y: number, z: number, halfX?: number, halfY?: number, halfZ?: number);
    /** Every valid box colshape of every resource; a new array on each read. ColshapeBox and ColshapeCuboid are one kind: both list the colshapes either made, and createColshape's with kind 'box'. */
    static readonly all: ColshapeBox[];
    /** How many valid box colshapes there are now (ColshapeBox and ColshapeCuboid alike). */
    static readonly count: number;
    /** The valid box colshape with that id; null for none or for a colshape of another kind. */
    static getByID(id: number): ColshapeBox | null;
    /** ColShapeType.Cuboid (3), as for every box and cuboid. */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** height is undefined for a box. Assigning does not change its geometry. */
    get height(): undefined;
    set height(value: number);
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is within the half-extents of pos on every axis, as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "colshape", for every kind. */
    readonly kind: "colshape";
    /** The box's highest corner: pos plus its half-extents. */
    readonly max: Vector3;
    /** maxZ is undefined for a box. Assigning does not change its geometry. */
    get maxZ(): undefined;
    set maxZ(value: number);
    /** The box's lowest corner: pos minus its half-extents. */
    readonly min: Vector3;
    /** minZ is undefined for a box. Assigning does not change its geometry. */
    get minZ(): undefined;
    set minZ(value: number);
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** points is undefined for a box. */
    readonly points: undefined;
    /** Centre of the box. Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** radius is undefined for a box. Assigning does not change its geometry. */
    get radius(): undefined;
    set radius(value: number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export class ColshapeCircle {
    /** Creates a circle colshape of `radius` metres (2 by default) around x, y at any height, in dimension 0. The server checks players, vehicles, peds and objects in it and raises `entityEnterColshape`/`entityLeaveColshape`. */
    constructor(x: number, y: number, radius?: number);
    /** Every valid circle colshape of every resource; a new array on each read. */
    static readonly all: ColshapeCircle[];
    /** How many valid circle colshapes there are now. */
    static readonly count: number;
    /** The valid circle colshape with that id; null for none or for a colshape of another kind. */
    static getByID(id: number): ColshapeCircle | null;
    /** ColShapeType.Circle (2). */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** height is undefined for a circle. Assigning does not change its geometry. */
    get height(): undefined;
    set height(value: number);
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is within radius of pos on x and y (z does not count), as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "colshape", for every kind. */
    readonly kind: "colshape";
    /** max is undefined for a circle. */
    readonly max: undefined;
    /** maxZ is undefined for a circle. Assigning does not change its geometry. */
    get maxZ(): undefined;
    set maxZ(value: number);
    /** min is undefined for a circle. */
    readonly min: undefined;
    /** minZ is undefined for a circle. Assigning does not change its geometry. */
    get minZ(): undefined;
    set minZ(value: number);
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** points is undefined for a circle. */
    readonly points: undefined;
    /** Centre of the circle; z does not count. Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Radius of the circle in metres, 2 by default; only x and y count. Assigning re-sends the colshape; NaN is 0. */
    radius: number;
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export class ColshapeCuboid {
    /** Creates a box colshape between two opposite corners given in any order, in dimension 0; a non-numeric coordinate counts as 0. The server checks players, vehicles, peds and objects in it and raises `entityEnterColshape`/`entityLeaveColshape`. */
    constructor(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number);
    /** Every valid box colshape of every resource; a new array on each read. ColshapeBox and ColshapeCuboid are one kind: both list the colshapes either made, and createColshape's with kind 'box'. */
    static readonly all: ColshapeCuboid[];
    /** How many valid box colshapes there are now (ColshapeBox and ColshapeCuboid alike). */
    static readonly count: number;
    /** The valid box colshape with that id; null for none or for a colshape of another kind. */
    static getByID(id: number): ColshapeCuboid | null;
    /** ColShapeType.Cuboid (3), as for every box and cuboid. */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** height is undefined for a cuboid. Assigning does not change its geometry. */
    get height(): undefined;
    set height(value: number);
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is within the half-extents of pos on every axis, as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "colshape", for every kind. */
    readonly kind: "colshape";
    /** The cuboid's highest corner: pos plus its half-extents. */
    readonly max: Vector3;
    /** maxZ is undefined for a cuboid. Assigning does not change its geometry. */
    get maxZ(): undefined;
    set maxZ(value: number);
    /** The cuboid's lowest corner: pos minus its half-extents. */
    readonly min: Vector3;
    /** minZ is undefined for a cuboid. Assigning does not change its geometry. */
    get minZ(): undefined;
    set minZ(value: number);
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** points is undefined for a cuboid. */
    readonly points: undefined;
    /** Centre of the cuboid (made from its two corners). Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** radius is undefined for a cuboid. Assigning does not change its geometry. */
    get radius(): undefined;
    set radius(value: number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export class ColshapeCylinder {
    /** Creates a cylinder colshape of `radius` metres around x, y, from z up to z + `height` (both 2 by default), in dimension 0. The server checks players, vehicles, peds and objects in it and raises `entityEnterColshape`/`entityLeaveColshape`. */
    constructor(x: number, y: number, z: number, radius?: number, height?: number);
    /** Every valid cylinder colshape of every resource; a new array on each read. */
    static readonly all: ColshapeCylinder[];
    /** How many valid cylinder colshapes there are now. */
    static readonly count: number;
    /** The valid cylinder colshape with that id; null for none or for a colshape of another kind. */
    static getByID(id: number): ColshapeCylinder | null;
    /** ColShapeType.Cylinder (1). */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Height in metres above pos.z: the cylinder reaches from z to z + height; 2 by default. Assigning re-sends the colshape; NaN is 0. */
    height: number;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is within radius of pos on x and y and between pos.z and pos.z + height, as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "colshape", for every kind. */
    readonly kind: "colshape";
    /** max is undefined for a cylinder. */
    readonly max: undefined;
    /** maxZ is undefined for a cylinder. Assigning does not change its geometry. */
    get maxZ(): undefined;
    set maxZ(value: number);
    /** min is undefined for a cylinder. */
    readonly min: undefined;
    /** minZ is undefined for a cylinder. Assigning does not change its geometry. */
    get minZ(): undefined;
    set minZ(value: number);
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** points is undefined for a cylinder. */
    readonly points: undefined;
    /** Centre of the cylinder's base. Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Radius of the cylinder in metres, 2 by default. Assigning re-sends the colshape; NaN is 0. */
    radius: number;
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export class ColshapePolygon {
    /** Creates a polygon colshape from its corners (objects with x, y, or a flat list x1, y1, x2, y2, …) between heights `minZ` and `maxZ`, in dimension 0; with fewer than 3 corners it contains nothing. The server checks players, vehicles, peds and objects in it and raises `entityEnterColshape`/`entityLeaveColshape`. */
    constructor(minZ: number, maxZ: number, points: { x: number; y: number }[]);
    constructor(minZ: number, maxZ: number, points: number[]);
    /** Every valid polygon colshape of every resource; a new array on each read. */
    static readonly all: ColshapePolygon[];
    /** How many valid polygon colshapes there are now. */
    static readonly count: number;
    /** The valid polygon colshape with that id; null for none or for a colshape of another kind. */
    static getByID(id: number): ColshapePolygon | null;
    /** ColShapeType.Polygon (6). */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** height is undefined for a polygon. Assigning does not change its geometry. */
    get height(): undefined;
    set height(value: number);
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is inside the points on x and y and between minZ and maxZ (never with fewer than 3 points), as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "colshape", for every kind. */
    readonly kind: "colshape";
    /** max is undefined for a polygon. */
    readonly max: undefined;
    /** Highest z inside the polygon, 2 by default. Assigning re-sends the colshape; NaN is 0. */
    maxZ: number;
    /** min is undefined for a polygon. */
    readonly min: undefined;
    /** Lowest z inside the polygon, 0 by default. Assigning re-sends the colshape; NaN is 0. */
    minZ: number;
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** Its points as Vector2 (x, y) in world coordinates; with fewer than 3 it contains nothing. A new array on each read. */
    readonly points: Vector2[];
    /** Not used by a polygon: its points are in world coordinates; (0, 0, 0) unless assigned. Assigning stores it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** radius is undefined for a polygon. Assigning does not change its geometry. */
    get radius(): undefined;
    set radius(value: number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export class ColshapeRectangle {
    /** Creates a rectangle colshape between two opposite corners given in any order, at any height, in dimension 0; a non-numeric coordinate counts as 0. The server checks players, vehicles, peds and objects in it and raises `entityEnterColshape`/`entityLeaveColshape`. */
    constructor(x1: number, y1: number, x2: number, y2: number);
    /** Every valid rectangle colshape of every resource; a new array on each read. */
    static readonly all: ColshapeRectangle[];
    /** How many valid rectangle colshapes there are now. */
    static readonly count: number;
    /** The valid rectangle colshape with that id; null for none or for a colshape of another kind. */
    static getByID(id: number): ColshapeRectangle | null;
    /** ColShapeType.Rectangle (4). */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** height is undefined for a rectangle. Assigning does not change its geometry. */
    get height(): undefined;
    set height(value: number);
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is within the half-extents of pos on x and y (z does not count), as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "colshape", for every kind. */
    readonly kind: "colshape";
    /** The upper corner of the rectangle on the x and y axes as a Vector2. */
    readonly max: Vector2;
    /** maxZ is undefined for a rectangle. Assigning does not change its geometry. */
    get maxZ(): undefined;
    set maxZ(value: number);
    /** The lower corner of the rectangle on the x and y axes as a Vector2. */
    readonly min: Vector2;
    /** minZ is undefined for a rectangle. Assigning does not change its geometry. */
    get minZ(): undefined;
    set minZ(value: number);
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** points is undefined for a rectangle. */
    readonly points: undefined;
    /** Centre of the rectangle; z does not count. Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** radius is undefined for a rectangle. Assigning does not change its geometry. */
    get radius(): undefined;
    set radius(value: number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export class ColshapeSphere {
    /** Creates a sphere colshape of `radius` metres (2 by default) around x, y, z, in dimension 0. The server checks players, vehicles, peds and objects in it and raises `entityEnterColshape`/`entityLeaveColshape`. */
    constructor(x: number, y: number, z: number, radius?: number);
    /** Every valid sphere colshape of every resource; a new array on each read. */
    static readonly all: ColshapeSphere[];
    /** How many valid sphere colshapes there are now. */
    static readonly count: number;
    /** The valid sphere colshape with that id; null for none or for a colshape of another kind. */
    static getByID(id: number): ColshapeSphere | null;
    /** ColShapeType.Sphere (0). */
    readonly colshapeType: number;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Entities inside receive a leave event first. Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Entities in this dimension trigger it, 0 by default (one in a negative dimension also triggers a colshape in dimension 0); -2147483648 makes it react in every dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomColshapeMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** height is undefined for a sphere. Assigning does not change its geometry. */
    get height(): undefined;
    set height(value: number);
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Checks the last enter or leave event for this entity or ID. The server checks dimension and `playersOnly` about every 150 ms. Returns false for invalid or unreported entities. */
    isEntityIn(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | VirtualEntity | number | null): boolean;
    /** Whether its dimension is -2147483648 (every dimension). Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Whether the point is within radius of pos (in 3D), as this host computes it; no dimension check, and a non-finite component counts as 0. */
    isPointIn(point: Vector3Like): boolean;
    /** Always "colshape", for every kind. */
    readonly kind: "colshape";
    /** max is undefined for a sphere. */
    readonly max: undefined;
    /** maxZ is undefined for a sphere. Assigning does not change its geometry. */
    get maxZ(): undefined;
    set maxZ(value: number);
    /** min is undefined for a sphere. */
    readonly min: undefined;
    /** minZ is undefined for a sphere. Assigning does not change its geometry. */
    get minZ(): undefined;
    set minZ(value: number);
    /** True: only players trigger entityEnterColshape and entityLeaveColshape; false (the default): vehicles, peds and objects too, native ones included. */
    playersOnly: boolean;
    /** points is undefined for a sphere. */
    readonly points: undefined;
    /** Centre of the sphere. Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Radius of the sphere in metres, 2 by default. Assigning re-sends the colshape; NaN is 0. */
    radius: number;
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomColshapeMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomColshapeMeta>): void;
    /** Sends each key to all players, including late joiners. Moving the shape retains its data. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.Colshape (7); the shape is colshapeType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export const ConnectDeniedReason: {
    readonly DEBUG_NOT_ALLOWED: 2;
    readonly WRONG_BRANCH: 1;
    readonly WRONG_CDN_URL: 4;
    readonly WRONG_PASSWORD: 3;
    readonly WRONG_VERSION: 0;
};

export class ConnectionInfo {
    /** Cannot be constructed: `new` throws a `TypeError`. A connection waiting in the queue comes to `connectionQueueAdd` and `connectionQueueRemove` handlers and from `ConnectionInfo.all` and `ConnectionInfo.getByID(id)`. */
    private constructor();
    /** A new array of waiting connections. With `connectionQueue = true` the script decides whom to accept. When the server is full, approved clients also queue with `isAccepted = true` even if manual approval is off. */
    static readonly all: ConnectionInfo[];
    /** The waiting connection with this id, or null. */
    static getByID(id: number): ConnectionInfo | null;
    /** Approves entry when a slot is available. Set `sendNames` to `false` to hide other players’ names. If omitted, the server uses `sendPlayerNames` from `server.toml`, which defaults to `true`. Has no effect after the client leaves the queue. */
    accept(sendNames?: boolean): void;
    /** The token the client got from the server's early-auth page (useEarlyAuth); empty without one. */
    readonly authToken: string;
    /** The client's release channel. */
    readonly branch: string;
    /** The client's build number. */
    readonly build: number;
    /** Always empty: the client's join request carries no CDN address. */
    readonly cdnUrl: string;
    /** The cloud check of the client's identity, a CloudAuthResult: 0 verified, 1 nothing checked (no cloud auth or no ticket), 2 refused. */
    readonly cloudAuthResult: number;
    /** The account id the client gave for the cloud check; empty without one. */
    readonly cloudID: string;
    /** Disconnects a waiting client. The default reason is `connection declined`. Keep the message within 512 UTF-8 bytes to avoid cutting a character. */
    decline(reason?: string): void;
    /** Always empty: the client's join request carries no Discord id. */
    readonly discordUserID: string;
    /** Always empty: the client's join request carries no third hardware id. */
    readonly hwid3: string;
    /** Always empty: the client's join request carries only the first hardware hash (hwidHash). */
    readonly hwidExHash: string;
    /** The hardware hash supplied by the client, as decimal text. Empty when no hash is supplied. */
    readonly hwidHash: string;
    /** The connection's id; the player gets the same id once admitted. */
    readonly id: number;
    /** The client's IP address as text. */
    readonly ip: string;
    /** True once accept() was called, and as the server reports it when the connection leaves the queue. */
    readonly isAccepted: boolean;
    /** Always false: the client's join request does not say whether it is a debug build. */
    readonly isDebug: boolean;
    /** The player name the client gave (up to 64 bytes). */
    readonly name: string;
    /** The password hash for this connection. An empty string when no password was supplied. */
    readonly passwordHash: string;
    /** Always empty: the client's join request carries no Social Club name. */
    readonly socialClubName: string;
    /** Always empty: the client's join request carries no Social Club id. */
    readonly socialID: string;
    /** Text next to the queue position. Keep it within 512 UTF-8 bytes to avoid cutting a character. Changes after the client leaves the queue are ignored. */
    get text(): string;
    set text(value: string);
    /** True while the connection waits in the queue; false once connectionQueueRemove's handlers ran. */
    readonly valid: boolean;
}

export class Entity {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every connected player, then every valid old-path vehicle, ped and object, then native vehicles and NPCs. A new array on each read. A virtual entity is a WorldObject, not an Entity: VirtualEntity.all lists it, and getEntities and the spatial queries still take it. */
    static readonly all: (Player | Vehicle | Ped | Object | NativeVehicle | NativePed)[];
    /** The length of Entity.all: players and entities, no virtual entities. */
    static readonly count: number;
    /** The valid player or old-path vehicle, ped or object of that network id, else the native vehicle or NPC of that script id; null for none, for a virtual entity and for an entity whose destroy() is pending, as Entity.all. */
    static getByID(id: number): Player | Vehicle | Ped | Object | NativeVehicle | NativePed | null;
    /** Players, peds, objects and virtual entities: whether attachTo attached it and it still is, by this host's record: false after detach() and once its parent is gone (the server then detaches it itself). On an old-path vehicle it is the old-path vehicle attached to this one, or null. */
    readonly attached: boolean | Vehicle | null;
    /** The parent attachTo attached it to, of any kind, while it is attached: null before an attach, after detach() and once that parent is gone (the server then detaches it itself). On a blip it is the entity the blip follows, assignable there. */
    readonly attachedTo: Player | Vehicle | Ped | Object | VirtualEntity | null;
    /** Use degrees with an optional offset in metres. The seven-argument form uses radians, inverted fixed rotation, ownBone 0 and entityBone 0 for players or peds. Invalid targets, bone names and native vehicle or ped parents throw. Server refusal rejects the promise. */
    attachTo(parent: Entity, boneIndex?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRotation?: boolean): Promise<boolean>;
    attachTo(parent: Entity, entityBone: number, ownBone: number, pos: Vector3Like, rot: Vector3Like, enableCollisions: boolean, noFixedRotation: boolean): Promise<boolean>;
    /** Whether it collides, by the server's record (true by default). Assigning sends it to the clients that have it; for one that is gone it throws. */
    collision: boolean;
    /** Removes the key from this host's own metadata: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `streamSyncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name of deleteStreamSyncedMeta: the same function. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `syncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name of deleteSyncedMeta: the same function. */
    deleteSyncedMetaData(key: string): boolean;
    /** Detaches it and resolves true once the server started the detach; false when it was not attached on the server or is invalid. On true this host's record (attached, attachedTo) clears; rejects when the server does not answer in 5 s. */
    detach(): Promise<boolean>;
    /** The dimension it is in (0 by default); assigning moves it there. Old-path entities take a 32-bit integer (else a RangeError; the fraction is dropped) and lose their owner, a vehicle its occupants too; native ones go through setDimension; blips, markers and colshapes truncate the value. */
    dimension: number;
    /** Whether it is frozen in place, by the server's record (false by default). Assigning sends it to the clients that have it; freezing a ped or object also takes its owner away. */
    frozen: boolean;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of this host's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setStreamSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMeta: the same function. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMetaKeys: the same function. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys setStreamSyncedMeta stored, as this host keeps them. */
    getStreamSyncedMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** Another name of getSyncedMeta: the same function. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** Another name of getSyncedMetaKeys: the same function. */
    getSyncedMetaDataKeys(): string[];
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** Whether this host's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key, as this host keeps them. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Another name of hasStreamSyncedMeta: the same function. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key, as this host keeps them. */
    hasSyncedMeta(key: string): boolean;
    /** Another name of hasSyncedMeta: the same function. */
    hasSyncedMetaData(key: string): boolean;
    /** Players, vehicles, NPCs and objects never share a number, and a removed one's number may be given again; native vehicles and NPCs have theirs from 65536. Blips, markers, colshapes, checkpoints and text labels share a counter of their own, voice channels another. */
    readonly id: number;
    /** Its kind by name; native vehicles and NPCs read "vehicle" and "ped". "entity" only while the server has not named an entity's kind yet. */
    readonly kind: "player" | "vehicle" | "ped" | "object" | "virtualEntity" | "blip" | "marker" | "colshape" | "checkpoint" | "textlabel" | "voiceChannel" | "virtualEntityGroup" | "entity";
    /** Its model hash. Assigning a name (hashed) or a hash changes it, and clients that have an old-path entity get it anew with the new model; a bad model throws a TypeError or RangeError. A native vehicle's or NPC's cannot be assigned. */
    get model(): number;
    set model(value: number | string);
    /** On a vehicle, ped or object: true while a script keeps its owner from changing (setNetOwner or resetNetOwner with disableMigration), by the server's record. On a player it means something else and is assignable: the server never makes that player an owner. */
    readonly netOwnershipDisabled: boolean;
    /** Moves native entities through their owner. Players and legacy entities reject non-finite values (`TypeError`) and coordinates beyond ±100000 m (`RangeError`). Blips, markers and colshapes move immediately and treat non-finite values as zero. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Clears ownership. Migration can assign a new owner unless `disableMigration` is true. Legacy entities clear `netOwner` immediately. Native entities return a promise. Players and virtual entities ignore this call. */
    resetNetOwner(disableMigration?: boolean): void | Promise<NativeEntityControlOutcome>;
    /** Its rotation in radians (a marker's and a virtual entity's stay in degrees). Assigning: an old-path entity turns on the server and its clients (non-finite components become 0, the server ignores a component beyond 36000); a player turns to z; a marker takes it at once. A native vehicle's cannot be assigned. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** Sets server-only data by key or object. Fires `metaChange` when `Object.is` reports a change. Keys become strings. Plain objects, arrays, vectors and colours are copied. Entities and functions keep their identity. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Requests ownership, optionally blocking migration. Watch `netOwnerChange` for legacy entities or await the native result. Players and virtual entities ignore ownership changes. An invalid player throws `TypeError`. */
    setNetOwner(player: Player, disableMigration?: boolean): void | Promise<NativeEntityControlOutcome>;
    /** Clients receive the value when they stream in the entity. Fires `streamSyncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomEntityStreamSyncedMeta>): void;
    /** Another name of setStreamSyncedMeta: the same function. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomEntityStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomEntityStreamSyncedMeta>): void;
    /** Sends the value to all connected clients. Fires `syncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntitySyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomEntitySyncedMeta>): void;
    /** Another name of setSyncedMeta: the same function. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomEntitySyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomEntitySyncedMeta>): void;
    /** Whether clients may have it at all (true by default). Assigning false takes it from every client and takes away its owner (a vehicle's occupants are put out); true lets clients in range get it again. A virtual entity's cannot be assigned. */
    streamed: boolean;
    /** Metres within which clients get it; 0 (the default) is the server's distance. Assigning is clamped to 0..20000 with the fraction dropped (a native one goes through setStreamingDistance); a virtual entity's and a checkpoint's cannot be assigned. */
    streamingDistance: number;
    /** The server's time in milliseconds (unsigned 32-bit) of the last state the host got for it; 0 until the first one, and a virtual entity's stays 0. */
    readonly timestamp: number;
    /** Its BaseObjectType: Player 0, Vehicle 1, Ped 2, Object 3, Blip 4, VoiceChannel 6, Colshape 7, Checkpoint 8, VirtualEntity 20, VirtualEntityGroup 21, Marker 22, TextLabel 23; -1 while the server has not named an entity's kind. */
    readonly type: number;
    /** Check this flag before using an object. Removal sets it to `false`. For asynchronous removal, wait for `destroy()` to finish. A refusal can make the object valid again. */
    readonly valid: boolean;
    /** Whether clients show it (true by default), by the server's record; assigning sends it to the clients that have it. Blips, markers and checkpoints take it as one of their options. */
    visible: boolean;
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
    /** The name of the event clientDeleteObject. */
    readonly clientDeleteObject: "clientDeleteObject";
    /** The name of the event clientRequestObject. */
    readonly clientRequestObject: "clientRequestObject";
    /** The name of the event connectionQueueAdd. */
    readonly connectionQueueAdd: "connectionQueueAdd";
    /** The name of the event connectionQueueRemove. */
    readonly connectionQueueRemove: "connectionQueueRemove";
    /** The name of the event consoleCommand. */
    readonly consoleCommand: "consoleCommand";
    /** The name of the event entityCreating. */
    readonly entityCreating: "entityCreating";
    /** The name of the event entityEnterColshape. */
    readonly entityEnterColshape: "entityEnterColshape";
    /** The name of the event entityLeaveColshape. */
    readonly entityLeaveColshape: "entityLeaveColshape";
    /** The name of the event entityModelMissing. */
    readonly entityModelMissing: "entityModelMissing";
    /** The name of the event entityStreamIn. */
    readonly entityStreamIn: "entityStreamIn";
    /** The name of the event entityStreamOut. */
    readonly entityStreamOut: "entityStreamOut";
    /** The name of the event explosion. */
    readonly explosion: "explosion";
    /** The name of the event givePedScriptedTask. */
    readonly givePedScriptedTask: "givePedScriptedTask";
    /** The name of the event globalMetaChange. */
    readonly globalMetaChange: "globalMetaChange";
    /** The name of the event globalSyncedMetaChange. */
    readonly globalSyncedMetaChange: "globalSyncedMetaChange";
    /** The name of the event localMetaChange. */
    readonly localMetaChange: "localMetaChange";
    /** The name of the event metaChange. */
    readonly metaChange: "metaChange";
    /** The name of the event nativeVehicleCreated. */
    readonly nativeVehicleCreated: "nativeVehicleCreated";
    /** The name of the event nativeVehicleOwnerChanged. */
    readonly nativeVehicleOwnerChanged: "nativeVehicleOwnerChanged";
    /** The name of the event nativeVehicleRemoved. */
    readonly nativeVehicleRemoved: "nativeVehicleRemoved";
    /** The name of the event netOwnerChange. */
    readonly netOwnerChange: "netOwnerChange";
    /** The name of the event pedDamage. */
    readonly pedDamage: "pedDamage";
    /** The name of the event pedDeath. */
    readonly pedDeath: "pedDeath";
    /** The name of the event pedHeal. */
    readonly pedHeal: "pedHeal";
    /** The name of the event playerAnimationChange. */
    readonly playerAnimationChange: "playerAnimationChange";
    /** The name of the event playerChangedNativeVehicleSeat. */
    readonly playerChangedNativeVehicleSeat: "playerChangedNativeVehicleSeat";
    /** The name of the event playerChangedVehicleSeat. */
    readonly playerChangedVehicleSeat: "playerChangedVehicleSeat";
    /** The name of the event playerChangeVehicleSeat. */
    readonly playerChangeVehicleSeat: "playerChangeVehicleSeat";
    /** The name of the event playerConnect. */
    readonly playerConnect: "playerConnect";
    /** The name of the event playerConnectDenied. */
    readonly playerConnectDenied: "playerConnectDenied";
    /** The name of the event playerDamage. */
    readonly playerDamage: "playerDamage";
    /** The name of the event playerDeath. */
    readonly playerDeath: "playerDeath";
    /** The name of the event playerDimensionChange. */
    readonly playerDimensionChange: "playerDimensionChange";
    /** The name of the event playerDisconnect. */
    readonly playerDisconnect: "playerDisconnect";
    /** The name of the event playerEnteredNativeVehicle. */
    readonly playerEnteredNativeVehicle: "playerEnteredNativeVehicle";
    /** The name of the event playerEnteredVehicle. */
    readonly playerEnteredVehicle: "playerEnteredVehicle";
    /** The name of the event playerEnteringVehicle. */
    readonly playerEnteringVehicle: "playerEnteringVehicle";
    /** The name of the event playerEnterVehicle. */
    readonly playerEnterVehicle: "playerEnterVehicle";
    /** The name of the event playerHeal. */
    readonly playerHeal: "playerHeal";
    /** The name of the event playerInteriorChange. */
    readonly playerInteriorChange: "playerInteriorChange";
    /** The name of the event playerLeaveVehicle. */
    readonly playerLeaveVehicle: "playerLeaveVehicle";
    /** The name of the event playerLeavingVehicle. */
    readonly playerLeavingVehicle: "playerLeavingVehicle";
    /** The name of the event playerLeftNativeVehicle. */
    readonly playerLeftNativeVehicle: "playerLeftNativeVehicle";
    /** The name of the event playerLeftVehicle. */
    readonly playerLeftVehicle: "playerLeftVehicle";
    /** The name of the event playerReady. */
    readonly playerReady: "playerReady";
    /** The name of the event playerRequestControl. */
    readonly playerRequestControl: "playerRequestControl";
    /** The name of the event playerSpawn. */
    readonly playerSpawn: "playerSpawn";
    /** The name of the event playerWeaponChange. */
    readonly playerWeaponChange: "playerWeaponChange";
    /** The name of the event removeEntity. */
    readonly removeEntity: "removeEntity";
    /** The name of the event requestSyncedScene. */
    readonly requestSyncedScene: "requestSyncedScene";
    /** The name of the event resourceError. */
    readonly resourceError: "resourceError";
    /** The name of the event resourceStart. */
    readonly resourceStart: "resourceStart";
    /** The name of the event resourceStop. */
    readonly resourceStop: "resourceStop";
    /** The name of the event serverStarted. */
    readonly serverStarted: "serverStarted";
    /** The name of the event startFire. */
    readonly startFire: "startFire";
    /** The name of the event startProjectile. */
    readonly startProjectile: "startProjectile";
    /** The name of the event startSyncedScene. */
    readonly startSyncedScene: "startSyncedScene";
    /** The name of the event stopSyncedScene. */
    readonly stopSyncedScene: "stopSyncedScene";
    /** The name of the event streamSyncedMetaChange. */
    readonly streamSyncedMetaChange: "streamSyncedMetaChange";
    /** The name of the event syncedMetaChange. */
    readonly syncedMetaChange: "syncedMetaChange";
    /** The name of the event updateSyncedScene. */
    readonly updateSyncedScene: "updateSyncedScene";
    /** The name of the event vehicleAttach. */
    readonly vehicleAttach: "vehicleAttach";
    /** The name of the event vehicleDamage. */
    readonly vehicleDamage: "vehicleDamage";
    /** The name of the event vehicleDestroy. */
    readonly vehicleDestroy: "vehicleDestroy";
    /** The name of the event vehicleDetach. */
    readonly vehicleDetach: "vehicleDetach";
    /** The name of the event vehicleHorn. */
    readonly vehicleHorn: "vehicleHorn";
    /** The name of the event vehicleSiren. */
    readonly vehicleSiren: "vehicleSiren";
    /** The name of the event voiceConnection. */
    readonly voiceConnection: "voiceConnection";
    /** The name of the event weaponDamage. */
    readonly weaponDamage: "weaponDamage";
};

export const ExplosionType: {
    readonly Barrel: 27;
    readonly Bike: 10;
    readonly Blimp: 29;
    readonly Boat: 15;
    readonly Bullet: 18;
    readonly BzGas: 21;
    readonly Car: 7;
    readonly DirFlame: 12;
    readonly DirFlameExplode: 30;
    readonly DirGasCanister: 14;
    readonly DirSteam: 11;
    readonly DirWaterHydrant: 13;
    readonly Extinguisher: 24;
    readonly Firework: 35;
    readonly Flare: 22;
    readonly GasCanister: 23;
    readonly GasTank: 34;
    readonly Grenade: 0;
    readonly GrenadeLauncher: 1;
    readonly HiOctane: 6;
    readonly Molotov: 3;
    readonly PetrolPump: 9;
    readonly Plane: 8;
    readonly PlaneRocket: 32;
    readonly ProgrammableAr: 25;
    readonly Propane: 28;
    readonly ProxMine: 37;
    readonly Rocket: 4;
    readonly ShipDestroy: 16;
    readonly SmokeGrenade: 20;
    readonly SmokeGrenadeLauncher: 19;
    readonly Snowball: 36;
    readonly StickyBomb: 2;
    readonly Tanker: 31;
    readonly TankShell: 5;
    readonly Train: 26;
    readonly Truck: 17;
    readonly Unknown: -1;
    readonly ValkyrieCannon: 38;
    readonly VehicleBullet: 33;
};

export const File: {
    /** Checks a path inside this resource or a published file at `@pack/path`. An unknown asset pack throws. Throws outside a resource's code and for a path that leads out of the resource's folder. */
    exists(filename: string): boolean;
    /** Reads a file of this resource or a published asset at `@pack/path`: text as UTF-8 (default), "utf-16" as UTF-16 LE, "binary" as an ArrayBuffer; names ignore case, any other reads UTF-8. Returns an empty string or ArrayBuffer for a missing file. Throws outside a resource's code and for a path out of its folder. */
    read(filename: string, encoding: "binary"): ArrayBuffer;
    read(filename: string, encoding?: "utf-8" | "utf-16"): string;
};

export const FileEncoding: {
    readonly Binary: "binary";
    readonly Utf16: "utf-16";
    readonly Utf8: "utf-8";
};

export const KeyCode: {
    readonly "-": 189;
    readonly ",": 188;
    readonly ";": 186;
    readonly ".": 190;
    readonly "'": 222;
    readonly "[": 219;
    readonly "]": 221;
    readonly "/": 191;
    readonly "\\": 220;
    readonly "`": 192;
    readonly "=": 187;
    readonly "~": 192;
    readonly "1": "MouseLeft";
    readonly "100": "Numpad4";
    readonly "101": "Numpad5";
    readonly "102": "Numpad6";
    readonly "103": "Numpad7";
    readonly "104": "Numpad8";
    readonly "105": "Numpad9";
    readonly "106": "KpMultiply";
    readonly "107": "KpAdd";
    readonly "109": "KpSubtract";
    readonly "110": "KpDecimal";
    readonly "111": "KpDivide";
    readonly "112": "F1";
    readonly "113": "F2";
    readonly "114": "F3";
    readonly "115": "F4";
    readonly "116": "F5";
    readonly "117": "F6";
    readonly "118": "F7";
    readonly "119": "F8";
    readonly "12": "Clear";
    readonly "120": "F9";
    readonly "121": "F10";
    readonly "122": "F11";
    readonly "123": "F12";
    readonly "124": "F13";
    readonly "125": "F14";
    readonly "126": "F15";
    readonly "127": "F16";
    readonly "128": "F17";
    readonly "129": "F18";
    readonly "13": "Return";
    readonly "130": "F19";
    readonly "131": "F20";
    readonly "16": "Shift";
    readonly "17": "Ctrl";
    readonly "18": "Alt";
    readonly "186": ";";
    readonly "187": "=";
    readonly "188": ",";
    readonly "189": "-";
    readonly "190": ".";
    readonly "191": "/";
    readonly "192": "~";
    readonly "2": "MouseRight";
    readonly "20": "CapsLock";
    readonly "219": "[";
    readonly "220": "\\";
    readonly "221": "]";
    readonly "222": "'";
    readonly "27": "Escape";
    readonly "32": "Space";
    readonly "33": "PageUp";
    readonly "34": "PageDown";
    readonly "35": "End";
    readonly "36": "Home";
    readonly "37": "Left";
    readonly "38": "Up";
    readonly "39": "Right";
    readonly "4": "MouseMiddle";
    readonly "40": "Down";
    readonly "45": "Insert";
    readonly "46": "Delete";
    readonly "48": "Key0";
    readonly "49": "Key1";
    readonly "50": "Key2";
    readonly "51": "Key3";
    readonly "52": "Key4";
    readonly "53": "Key5";
    readonly "54": "Key6";
    readonly "55": "Key7";
    readonly "56": "Key8";
    readonly "57": "Key9";
    readonly "65": "A";
    readonly "66": "B";
    readonly "67": "C";
    readonly "68": "D";
    readonly "69": "E";
    readonly "70": "F";
    readonly "71": "G";
    readonly "72": "H";
    readonly "73": "I";
    readonly "74": "J";
    readonly "75": "K";
    readonly "76": "L";
    readonly "77": "M";
    readonly "78": "N";
    readonly "79": "O";
    readonly "8": "Backspace";
    readonly "80": "P";
    readonly "81": "Q";
    readonly "82": "R";
    readonly "83": "S";
    readonly "84": "T";
    readonly "85": "U";
    readonly "86": "V";
    readonly "87": "W";
    readonly "88": "X";
    readonly "89": "Y";
    readonly "9": "Tab";
    readonly "90": "Z";
    readonly "96": "Numpad0";
    readonly "97": "Numpad1";
    readonly "98": "Numpad2";
    readonly "99": "Numpad3";
    readonly A: 65;
    readonly Alt: 18;
    readonly B: 66;
    readonly Backspace: 8;
    readonly C: 67;
    readonly CapsLock: 20;
    readonly Clear: 12;
    readonly Ctrl: 17;
    readonly D: 68;
    readonly Delete: 46;
    readonly Down: 40;
    readonly E: 69;
    readonly End: 35;
    readonly Enter: 13;
    readonly Escape: 27;
    readonly F: 70;
    readonly F1: 112;
    readonly F10: 121;
    readonly F11: 122;
    readonly F12: 123;
    readonly F13: 124;
    readonly F14: 125;
    readonly F15: 126;
    readonly F16: 127;
    readonly F17: 128;
    readonly F18: 129;
    readonly F19: 130;
    readonly F2: 113;
    readonly F20: 131;
    readonly F3: 114;
    readonly F4: 115;
    readonly F5: 116;
    readonly F6: 117;
    readonly F7: 118;
    readonly F8: 119;
    readonly F9: 120;
    readonly G: 71;
    readonly H: 72;
    readonly Home: 36;
    readonly I: 73;
    readonly Insert: 45;
    readonly J: 74;
    readonly K: 75;
    readonly Key0: 48;
    readonly Key1: 49;
    readonly Key2: 50;
    readonly Key3: 51;
    readonly Key4: 52;
    readonly Key5: 53;
    readonly Key6: 54;
    readonly Key7: 55;
    readonly Key8: 56;
    readonly Key9: 57;
    readonly KpAdd: 107;
    readonly KpDecimal: 110;
    readonly KpDivide: 111;
    readonly KpMultiply: 106;
    readonly KpSubtract: 109;
    readonly L: 76;
    readonly Left: 37;
    readonly M: 77;
    readonly MouseLeft: 1;
    readonly MouseMiddle: 4;
    readonly MouseRight: 2;
    readonly N: 78;
    readonly Numpad0: 96;
    readonly Numpad1: 97;
    readonly Numpad2: 98;
    readonly Numpad3: 99;
    readonly Numpad4: 100;
    readonly Numpad5: 101;
    readonly Numpad6: 102;
    readonly Numpad7: 103;
    readonly Numpad8: 104;
    readonly Numpad9: 105;
    readonly O: 79;
    readonly P: 80;
    readonly PageDown: 34;
    readonly PageUp: 33;
    readonly Q: 81;
    readonly R: 82;
    readonly Return: 13;
    readonly Right: 39;
    readonly S: 83;
    readonly Shift: 16;
    readonly Space: 32;
    readonly T: 84;
    readonly Tab: 9;
    readonly U: 85;
    readonly Up: 38;
    readonly V: 86;
    readonly W: 87;
    readonly X: 88;
    readonly Y: 89;
    readonly Z: 90;
};

export class Marker {
    /** Creates a marker that every player in dimension 0 sees, with scale 1 and no rotation. Without `color` it is 255, 255, 255, 120; a colour without `a` gets alpha 255. Clients draw it within `streamingDistance` metres of their player: 300 by default, 0 for any distance. */
    constructor(type: number, position: Vector3Like, color?: RGBALike, streamingDistance?: number);
    /** Every valid marker of every resource; a new array on each read. */
    static readonly all: Marker[];
    /** How many markers Marker.all holds now. */
    static readonly count: number;
    /** The valid marker with that id; null for none. */
    static getByID(id: number): Marker | null;
    /** Colour, RGBA(255, 255, 255, 120) by default. Assigning takes { r, g, b, a }; each component is rounded and kept to 0..255, as clients take it, and a missing alpha is 255. */
    get color(): RGBA;
    set color(value: RGBALike);
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Clients draw it for players whose dimension sees it: in this dimension, 0 by default; in every one at -2147483648; and at 0 also for players in a negative dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** Direction passed to DRAW_MARKER, (0, 0, 0) by default; a non-finite component becomes 0. */
    get dir(): Vector3;
    set dir(value: Vector3Like);
    /** Turns to face the camera (DRAW_MARKER); false by default. */
    faceCamera: boolean;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** True when it has no target: every player gets it (clients draw it in its dimension). It cannot be changed after creation. */
    isGlobal: boolean;
    /** Always "marker". */
    readonly kind: "marker";
    /** GTA's marker type for DRAW_MARKER, as MarkerType; 1 by default. Truncated to an integer. */
    markerType: number;
    /** Where it is drawn. Assigning moves it for every player who gets it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Rotation in degrees passed to DRAW_MARKER, (0, 0, 0) by default; a non-finite component becomes 0. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** Size on x, y and z (DRAW_MARKER), (1, 1, 1) by default; a number given at creation sets all three, a number assigned later gives (0, 0, 0). A non-finite component becomes 0. */
    get scale(): Vector3;
    set scale(value: Vector3Like);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta>): void;
    /** Sends each key to all players or just the marker target, including late joiners. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Distance in metres from a player within which his client draws it: 300 by default, 0 for any distance. Set at creation only (the streamingDistance option, the constructor's fourth argument); a negative or non-numeric one gives 300. A client draws at most 96 of the server's markers in a frame: when more are in range, the nearest to its player. */
    readonly streamingDistance: number;
    /** The player who alone gets it (the target option at creation), kept as that player: null for a marker every player gets, or once he left. When he leaves nobody gets the marker any more, not the next player with his id; a target not connected at creation gives a marker nobody gets. */
    readonly target: Player | null;
    /** BaseObjectType.Marker (22); the marker's own type is markerType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
    /** Whether clients draw it; true by default. */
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

export const ModelType: {
    readonly "0": "Invalid";
    readonly "1": "Ped";
    readonly "10": "Blimp";
    readonly "11": "Autogyro";
    readonly "12": "Bike";
    readonly "13": "Bmx";
    readonly "14": "Boat";
    readonly "15": "Train";
    readonly "16": "Submarine";
    readonly "17": "Object";
    readonly "2": "Automobile";
    readonly "3": "Plane";
    readonly "4": "Trailer";
    readonly "5": "QuadBike";
    readonly "6": "SubmarineCar";
    readonly "7": "AmphibiousAutomobile";
    readonly "8": "AmphibiousQuadBike";
    readonly "9": "Heli";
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

export class NativePed {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every NPC createNativePed made, by any resource, that this host still holds as valid; a new array on each read (getNativePeds returns the same). */
    static readonly all: NativePed[];
    /** How many NPCs NativePed.all holds now. */
    static readonly count: number;
    /** The NPC of that script id (NativePed#id); null for none or one no longer valid. Ped.getByID and BaseObject.getByID find it too. */
    static getByID(id: number): NativePed | null;
    /** GET_PED_ARMOUR, as health. Assigning sends SET_PED_ARMOUR to its owner; the getter returns the value set until its node shows it (at most 3 s). */
    armour: number | null;
    /** Visual front-to-back multiplier, 0.85–1.15. Defaults to 1. Clients see the change when they stream this entity. */
    bodyDepth: number;
    /** Body shape on supported freemode models, 0.85–1.15. Defaults to 1. Independent of width and depth. Clients see the change when they stream this entity. */
    bodyShape: number;
    /** Visual width multiplier, 0.85–1.15. Defaults to 1. Clients see the change when they stream this entity. */
    bodyWidth: number;
    /** CLEAR_PED_TASKS on its owner; CLEAR_PED_TASKS_IMMEDIATELY with `immediately`. */
    clearTasks(immediately?: boolean): Promise<NativeVehicleCommandOutcome>;
    /** Whether it collides, from its owner's script game state node; true before it came. Assigning sends SET_ENTITY_COLLISION to its owner; the getter returns the value set until its node shows it (at most 3 s). */
    collision: boolean;
    /** The hash of the weapon in its hands, unsigned, from its owner's game state node (GET_SELECTED_PED_WEAPON); 0 before the node came. Assigning sends GIVE_WEAPON_TO_PED (when it has none) and SET_CURRENT_PED_WEAPON; a name is hashed to its owner; the getter returns the value set until its node shows it (at most 3 s). */
    currentWeapon: number;
    /** Removes the key from this host's own metadata of it: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the stream-synced key: the clients whose GTA has it lose it and streamSyncedMetaChange fires with the value undefined; false when the key was not there. Once the NPC is no longer valid, only this host's copy goes. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name of deleteStreamSyncedMeta: the same function. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes the synced key: the clients whose GTA has it lose it and syncedMetaChange fires with the value undefined; false when the key was not there. Once the NPC is no longer valid, only this host's copy goes. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name of deleteSyncedMeta: the same function. */
    deleteSyncedMetaData(key: string): boolean;
    /** Requests removal for everyone. `valid` becomes `false` immediately. Await `true` to confirm removal. On `false`, check `valid` again. A refusal restores a live entity. A repeat after removal returns `false` and leaves it invalid. */
    destroy(): Promise<boolean>;
    /** Assigning moves it (setDimension) and reads back at once; a refusal puts the old value back. fetch() reads the server's value. */
    dimension: number;
    /** Requests the latest server state immediately. Returns `null` when the NPC is gone. Changed records arrive automatically via `nativePedUpdate` at most once per 100 ms. No polling is required. */
    fetch(): Promise<NativePed | null>;
    /** Whether its position is frozen, from its owner's script game state node. Assigning sends FREEZE_ENTITY_POSITION to its owner; the getter returns the value set until its node shows it (at most 3 s). */
    frozen: boolean;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata of it, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of this host's own metadata of it (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata of it (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setStreamSyncedMeta stored under the key, as this host keeps it (not read back from a client); undefined for none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMeta: the same function. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMetaKeys: the same function. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys setStreamSyncedMeta stored, as this host keeps them. */
    getStreamSyncedMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as this host keeps it (not read back from a client); undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** Another name of getSyncedMeta: the same function. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** Another name of getSyncedMetaKeys: the same function. */
    getSyncedMetaDataKeys(): string[];
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** Whether this host's own metadata of it (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Another name of hasStreamSyncedMeta: the same function. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Another name of hasSyncedMeta: the same function. */
    hasSyncedMetaData(key: string): boolean;
    /** Latest heading in degrees (0–360). The server updates it automatically. */
    readonly heading: number;
    /** Latest reported health, or `null` until the first reading. Assigning sends SET_ENTITY_HEALTH to its owner; the getter returns the value set until its node shows it (at most 3 s). */
    health: number | null;
    /** Its script id, of the native range (from 65536, shared with NativeVehicle; never a legacy entity's id): unique while the server runs. Ped.getByID and BaseObject.getByID find it. */
    readonly id: number;
    /** True while GTA reports the NPC as dying or dead. Updates automatically. Returns `null` before the first report. */
    readonly isDead: boolean | null;
    /** Always "ped", as for any Ped. */
    readonly kind: "ped";
    /** GET_ENTITY_MAX_HEALTH, as health. Assigning sends SET_PED_MAX_HEALTH to its owner; the getter returns the value set until its node shows it (at most 3 s). */
    maxHealth: number | null;
    /** Its model hash as an unsigned 32-bit number: what createNativePed was given, a name hashed as varion.hash. */
    readonly model: number;
    /** Its GTA network object id, as the server last mirrored it (a changed record every 100 ms at most) or fetch() read it; 0 while it waits for an owner. */
    readonly netId: number;
    /** Another name for owner. */
    readonly netOwner: Player | null;
    /** True while a script keeps it with its owner (setNetOwner or resetNetOwner with disableMigration). */
    readonly netOwnershipDisabled: boolean;
    /** Player whose client simulates the NPC, or `null` while the NPC waits for an owner. Updates automatically. */
    readonly owner: Player | null;
    /** TASK_PLAY_ANIM on its owner, which loads the dictionary first ("refused" for one GTA does not have). Names: 1-64 printable ASCII characters without spaces. */
    playAnim(dict: string, name: string, blendInSpeed?: number, blendOutSpeed?: number, duration?: number, flag?: number, playbackRate?: number, lockX?: boolean, lockY?: boolean, lockZ?: boolean): Promise<NativeVehicleCommandOutcome>;
    /** Latest position. Assigning moves the NPC through its owner and updates this value until the next report. Non-finite coordinates or absolute values over 100000 on any axis throw `RangeError`. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** The ordinary hand-overs again, or with disableMigration its current owner kept. */
    resetNetOwner(disableMigration?: boolean): Promise<NativeEntityControlOutcome>;
    /** Visual height multiplier, 0.1–10. Defaults to 1. Keeps bodyWidth, bodyDepth and bodyShape unchanged. Values outside this range throw RangeError. Clients see this setting when they stream the entity. */
    scale: number;
    /** Sets height (0.1–10), width, depth and optional shape (0.85–1.15) together. Omitting shape resets it to 1. parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. An out-of-range value throws RangeError before any change. Collision stays unchanged. Clients see the change when they stream this entity. */
    setBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** Updates visibility and transfers ownership when possible. A server-created entity whose owner loses visibility waits in the new dimension with its state and a new `netId`. Client-created vehicles keep their owner until another eligible client receives them. */
    setDimension(dimension: number): Promise<NativeEntityControlOutcome>;
    /** SET_PED_INTO_VEHICLE on its owner, into a native vehicle (or the one of that network id); seat -1 is the driver's, -2 any free one. */
    setIntoVehicle(vehicle: NativeVehicle | number, seat?: number): Promise<NativeVehicleCommandOutcome>;
    /** This host's own metadata of it: no client sees it; metaChange fires on a change. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Transfers ownership after client acknowledgement (1.5 s). `disableMigration` pins the owner. `not-native` indicates an incompatible player, `refused` an ineligible owner and `waiting` a server-created entity awaiting ownership. */
    setNetOwner(player: Player, disableMigration?: boolean): Promise<NativeEntityControlOutcome>;
    /** SET_ENTITY_COORDS on its owner, then SET_ENTITY_HEADING when a heading (degrees) is given. */
    setPosition(pos: Vector3Like, heading?: number): Promise<NativeVehicleCommandOutcome>;
    /** Changes `streamed` immediately. An outcome other than `"done"` restores the previous value unless it has changed again. */
    setStreamed(streamed: boolean): Promise<NativeEntityControlOutcome>;
    /** Sets streamingDistance; one the server made keeps it for each of its lifetimes. */
    setStreamingDistance(distance: number): Promise<NativeEntityControlOutcome>;
    /** Stream-synced metadata: the clients whose GTA has it now read it (getStreamSyncedMeta, streamSyncedMetaChange there). */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPedStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomPedStreamSyncedMeta>): void;
    /** Another name of setStreamSyncedMeta: the same function. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPedStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomPedStreamSyncedMeta>): void;
    /** Synced metadata: every client whose GTA has it reads it (getSyncedMeta, syncedMetaChange there), one that gets it later gets it with it; the getters here read the scripts' own values. Throws for a value that cannot be sent. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPedSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomPedSyncedMeta>): void;
    /** Another name of setSyncedMeta: the same function. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPedSyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomPedSyncedMeta>): void;
    /** Whether players other than its owner get it; true by default. Assigning false takes it from every player but its owner, whose GTA simulates it, until it is true again. */
    streamed: boolean;
    /** Metres within which players see it, in place of the server's; 0 is the server's. Assigning sends it (0..20000, as the legacy entities'). */
    streamingDistance: number;
    /** TASK_GO_STRAIGHT_TO_COORD on its owner: speed 1 walks, 2 runs, 3 sprints; timeout in ms (-1 none); heading 40000 keeps the one the walk ends with. */
    taskGoStraightToCoord(pos: Vector3Like, speed?: number, timeout?: number, heading?: number, slide?: number): Promise<NativeVehicleCommandOutcome>;
    /** TASK_GO_TO_COORD_ANY_MEANS on its owner. */
    taskGoToCoordAnyMeans(pos: Vector3Like, speed?: number, p5?: number, p6?: boolean, walkingStyle?: number, p8?: number): Promise<NativeVehicleCommandOutcome>;
    /** TASK_WANDER_STANDARD on its owner; GTA's own scripts pass 10 and 10. Not an RPC native. */
    taskWanderStandard(p1?: number, p2?: number): Promise<NativeVehicleCommandOutcome>;
    /** When its owner captured the last update the server accepted, in the server's clock (ms), as of the last record the host got; 0 before one. */
    readonly timestamp: number;
    /** BaseObjectType.Ped (2), as any Ped. */
    readonly type: number;
    /** False during `destroy()` and after removal. A refusal restores `true` if the entity still exists. */
    readonly valid: boolean;
    /** Whether it is visible, from its owner's physical game state node; true before it came. Assigning sends SET_ENTITY_VISIBLE to its owner; the getter returns the value set until its node shows it (at most 3 s). */
    visible: boolean;
    /** No owner yet, or one whose client has not synced it yet: its tasks are queued until then. */
    readonly waiting: boolean;
}

export class NativeVehicle {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every native vehicle the host mirrors and holds as valid, a client script's car and a train carriage too; a new array on each read (getNativeVehicles returns the same). */
    static readonly all: NativeVehicle[];
    /** How many native vehicles NativeVehicle.all holds now. */
    static readonly count: number;
    /** The native vehicle of that script id (NativeVehicle#id); null for none or one that is gone. Vehicle.getByID and BaseObject.getByID find it too. */
    static getByID(id: number): NativeVehicle | null;
    /** By its GTA network object id (what a client script sees); null for none. */
    static getByNetId(netId: number): NativeVehicle | null;
    /** The native vehicle attached to it, from that vehicle's attach node; null for none. */
    readonly attached: NativeVehicle | null;
    /** The native vehicle it is attached to (a trailer to its truck, a car to a cargobob), from its owner's attach node; null for none. vehicleAttach and vehicleDetach tell the change. */
    readonly attachedTo: NativeVehicle | null;
    /** Synced body health. After a collision, check `engineHealth` and `petrolTankHealth` too. GTA may only report the last explicit body health setting. Assigning (clamped to -4000..10000) sends SET_VEHICLE_BODY_HEALTH to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    bodyHealth: number;
    /** SET_VEHICLE_DOOR_BROKEN on its owner; `remove` takes the door away. */
    breakDoor(door: number, remove?: boolean): Promise<NativeVehicleCommandOutcome>;
    /** Whether it collides, from its owner's script game state node; true before it came. Assigning sends SET_ENTITY_COLLISION to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    collision: boolean;
    /** GET_VEHICLE_CUSTOM_PRIMARY_COLOUR; null while it has none. Assigning null clears it. */
    get customPrimaryColor(): RGBA | null;
    set customPrimaryColor(value: RGBALike | null);
    /** GET_VEHICLE_CUSTOM_SECONDARY_COLOUR from its owner's appearance node, alpha 255; null while it has none. Assigning {r, g, b} (whole numbers 0..255, else a RangeError; alpha is not used) sends SET_VEHICLE_CUSTOM_SECONDARY_COLOUR to its owner, and null clears it. */
    get customSecondaryColor(): RGBA | null;
    set customSecondaryColor(value: RGBALike | null);
    /** SET_VEHICLE_ENVEFF_SCALE's scale 0..255 from its owner's appearance node (rust, snow on some models); 0 before the node came. Assigning (clamped to 0..255, truncated) sends SET_VEHICLE_ENVEFF_SCALE to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    darkness: number;
    /** Removes the key from this host's own metadata of it: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the stream-synced key: the clients whose GTA has it lose it and streamSyncedMetaChange fires with the value undefined; false when the key was not there. Once the vehicle is gone, only this host's copy goes. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name of deleteStreamSyncedMeta: the same function. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes the synced key: the clients whose GTA has it lose it and syncedMetaChange fires with the value undefined; false when the key was not there. Once the vehicle is gone, only this host's copy goes. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name of deleteSyncedMeta: the same function. */
    deleteSyncedMetaData(key: string): boolean;
    /** Requests removal for everyone. `valid` becomes `false` immediately. Await `true` to confirm removal. On `false`, check `valid` again. A refusal restores a live entity. A repeat after removal returns `false` and leaves it invalid. */
    destroy(): Promise<boolean>;
    /** Assigning moves it (setDimension) and reads back at once; a refusal puts the old value back. */
    dimension: number;
    /** The dirt level its owner's appearance node carries (GET_VEHICLE_DIRT_LEVEL, a whole number); 0 until the server read it. Assigning a whole number 0..15 (else a RangeError) sends SET_VEHICLE_DIRT_LEVEL to its owner. */
    dirtLevel: number;
    /** Another name of getWheelHasTire: false once wheel 0..7 runs on its rim, from its owner's health node. */
    doesWheelHasTire(wheelId: number): boolean;
    /** The player in seat 1 by its occupants as the server last mirrored them; null when no player drives. */
    readonly driver: Player | null;
    /** Its owner's health node, as GET_VEHICLE_ENGINE_HEALTH: 1000 undamaged (also before the node came), below 0 on fire. Assigning (clamped to -4000..10000) sends SET_VEHICLE_ENGINE_HEALTH to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    engineHealth: number;
    /** GET_IS_VEHICLE_ENGINE_RUNNING. Assigning is SET_VEHICLE_ENGINE_ON(value, instantly, disableAutoStart) on its owner. */
    engineOn: boolean;
    /** Whether its position is frozen, from its owner's script game state node (FREEZE_ENTITY_POSITION). Assigning sends FREEZE_ENTITY_POSITION to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    frozen: boolean;
    /** Its appearance values as the legacy vehicle writes them (base64 of the varion.vehicle-state JSON), read through this vehicle's own getters; a value it has no getter for is left out. */
    getAppearanceDataBase64(): string;
    /** Armoured window 0..7's health from its owner's damage status node (CVehicleDamageStatusDataNode): 100 whole (also without armoured windows). Setting it keeps the value on the server, which it returns from then on: GTA has no native for it, so the car in the game does not change. */
    getArmoredWindowHealth(windowId: number): number;
    /** The hits armoured window 0..7 took, from its owner's damage status node (CVehicleDamageStatusDataNode). */
    getArmoredWindowShootCount(windowId: number): number;
    /** VehicleBumperDamage of bumper 0 (front) or 1 (rear) from its owner's damage status node (CVehicleDamageStatusDataNode). */
    getBumperDamageLevel(bumperId: number): number;
    /** Its damage values as the legacy vehicle writes them (base64 of the varion.vehicle-state JSON), read through this vehicle's own getters; a value it has no getter for is left out. */
    getDamageStatusBase64(): string;
    /** 0 closed, otherwise how far open, from its game state node (GET_VEHICLE_DOOR_STATUS); doors 0..6. */
    getDoorState(door: number): number;
    /** IS_VEHICLE_EXTRA_TURNED_ON. */
    getExtra(extraId: number): boolean;
    /** Its gamestate values as the legacy vehicle writes them (base64 of the varion.vehicle-state JSON), read through this vehicle's own getters; a value it has no getter for is left out. */
    getGamestateDataBase64(): string;
    /** Its health values as the legacy vehicle writes them (base64 of the varion.vehicle-state JSON), read through this vehicle's own getters; a value it has no getter for is left out. Wheels: as many as its model has (8 for a model the catalog does not know). */
    getHealthDataBase64(): string;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata of it, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleMeta, K>;
    /** The keys of this host's own metadata of it (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata of it (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The bullet holes in part 0..5 (VehiclePart) from its owner's damage status node (CVehicleDamageStatusDataNode). */
    getPartBulletHoles(partId: number): number;
    /** VehiclePartDamage 0..3 of part 0..5 (VehiclePart) from its owner's damage status node (CVehicleDamageStatusDataNode). */
    getPartDamageLevel(partId: number): number;
    /** Its script values as the legacy vehicle writes them (base64 of the varion.vehicle-state JSON), read through this vehicle's own getters; a value it has no getter for is left out. */
    getScriptDataBase64(): string;
    /** The value setStreamSyncedMeta stored under the key, as this host keeps it (not read back from a client); undefined for none. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMeta: the same function. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMetaKeys: the same function. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys setStreamSyncedMeta stored, as this host keeps them. */
    getStreamSyncedMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as this host keeps it (not read back from a client); undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** Another name of getSyncedMeta: the same function. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** Another name of getSyncedMetaKeys: the same function. */
    getSyncedMetaDataKeys(): string[];
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** The ammo a script allowed vehicle weapon 0..15 (-1 unlimited, the default). */
    getWeaponCapacity(weaponIndex: number): number;
    /** What a script set for wheel 0..7 (setWheelCamber); 0 before. GTA's sync tree does not carry it. */
    getWheelCamber(wheel: number): number;
    /** False once wheel 0..7 runs on its rim, from its owner's health node. */
    getWheelHasTire(wheelId: number): boolean;
    /** What a script set for wheel 0..7 (setWheelHealth); 1000 before. GTA's sync tree does not carry it. */
    getWheelHealth(wheel: number): number;
    /** What a script set for wheel 0..7 (setWheelHeight); 0 before. GTA's sync tree does not carry it. */
    getWheelHeight(wheel: number): number;
    /** What a script set for wheel 0..7 (setWheelRimRadius); 0 before. GTA's sync tree does not carry it. */
    getWheelRimRadius(wheel: number): number;
    /** What a script set for wheel 0..7 (setWheelTrackWidth); 0 before. GTA's sync tree does not carry it. */
    getWheelTrackWidth(wheel: number): number;
    /** What a script set for wheel 0..7 (setWheelTyreRadius); 0 before. GTA's sync tree does not carry it. */
    getWheelTyreRadius(wheel: number): number;
    /** What a script set for wheel 0..7 (setWheelTyreWidth); 0 before. GTA's sync tree does not carry it. */
    getWheelTyreWidth(wheel: number): number;
    /** Whether its owner's damage status node (CVehicleDamageStatusDataNode) carries armoured windows. */
    readonly hasArmoredWindows: boolean;
    /** Whether this host's own metadata of it (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Another name of hasStreamSyncedMeta: the same function. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Another name of hasSyncedMeta: the same function. */
    hasSyncedMetaData(key: string): boolean;
    /** True after setTimedExplosion(true, ...) until it is set false (the server's record). */
    readonly hasTimedExplosion: boolean;
    /** Degrees, 0..360. */
    readonly heading: number;
    /** Whether its high beams are on, from its owner's game state node (GET_VEHICLE_LIGHTS_STATE's highbeamsOn). */
    readonly highbeamsOn: boolean;
    /** Its script id, of the native range (from 65536, shared with NativePed; never a legacy entity's id): unique while the server runs. Vehicle.getByID and BaseObject.getByID find it. */
    readonly id: number;
    /** Its turn indicators: 0 off, 1 left, 2 right, 3 both (hazard lights). Not in GTA's sync trees: the server holds what its owner's client reports (its driver, a client script, GTA's driving task) and sets it on every copy; assigning does that at once, the owner's car included -- a car the server made takes it once it has an owner. Anything but 0..3 throws a RangeError. */
    indicatorLights: number;
    /** Whether light 0..21 (GTA's 22) is broken, from its owner's damage status node (CVehicleDamageStatusDataNode); another index throws a RangeError. */
    isLightDamaged(lightId: number): boolean;
    /** Whether its train is a script's (CREATE_MISSION_TRAIN). From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    isMissionTrain: boolean;
    /** True while it has a custom primary colour (customPrimaryColor is not null), as its owner's appearance node says. */
    readonly isPrimaryColorRGB: boolean;
    /** True while it has a custom secondary colour (customSecondaryColor is not null), as its owner's appearance node says. */
    readonly isSecondaryColorRGB: boolean;
    /** Whether siren light 0..19 is broken, from its owner's damage status node (CVehicleDamageStatusDataNode). */
    isSpecialLightDamaged(specialLightId: number): boolean;
    /** Whether it is its train's last carriage. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    isTrainCaboose: boolean;
    /** Whether it is its train's engine. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    isTrainEngine: boolean;
    /** Whether wheel 0..7's tyre is burst, from its owner's health node. */
    isWheelBurst(wheelId: number): boolean;
    /** Whether wheel 0..7 is off: setWheelDetached broke it off, or its owner's health node says GTA lost it (a crash too). */
    isWheelDetached(wheelId: number): boolean;
    /** The server's record of setWheelOnFire for wheel 0..7. */
    isWheelOnFire(wheelId: number): boolean;
    /** Whether window 0..7 is smashed, from its owner's damage status node (CVehicleDamageStatusDataNode). */
    isWindowDamaged(windowId: number): boolean;
    /** Whether a script rolled window 0..7 down (setWindowOpened); the sync tree does not carry it. */
    isWindowOpened(windowId: number): boolean;
    /** Always "vehicle", as for any Vehicle. */
    readonly kind: "vehicle";
    /** -1 without one. */
    livery: number;
    /** VehicleLockState (GET_VEHICLE_DOOR_LOCK_STATUS): 1 unlocked, 2 locked. */
    lockState: number;
    /** Model hash; 0 until the server read it. */
    readonly model: number;
    /** The kit field of its owner's appearance node: 0 without a kit, else 1..3, not the index SET_VEHICLE_MOD_KIT was given. Assigning a whole number 0..255 (else a RangeError) sends SET_VEHICLE_MOD_KIT to its owner; setMod needs a kit. */
    modKit: number;
    /** Which neon sides are on, from its owner's appearance node, a new object on each read. Assigning sends SET_VEHICLE_NEON_ENABLED for each side (a side left out is off) to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    neon: { left: boolean; right: boolean; front: boolean; back: boolean };
    /** Its neon colour from its owner's appearance node, alpha 255; GTA's default 255, 0, 255 before the node came. Assigning sends SET_VEHICLE_NEON_COLOUR ({r, g, b}) to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    neonColor: RGBA;
    /** Its GTA network object id; 0 while a car the server made waits for an owner. */
    readonly netId: number;
    /** Another name for owner. */
    readonly netOwner: Player | null;
    /** True while a script keeps it with its owner (setNetOwner or resetNetOwner with disableMigration). */
    readonly netOwnershipDisabled: boolean;
    /** Whether its lights are on, from its owner's game state node (GET_VEHICLE_LIGHTS_STATE's lightsOn). */
    readonly nightlightOn: boolean;
    /** Up to eight characters, as its owner's appearance node carries them (GET_VEHICLE_NUMBER_PLATE_TEXT); compare it trimmed. Assigned text is cut to 8 printable ASCII characters. */
    numberPlateText: string;
    /** The player whose client simulates it (NETWORK_GET_ENTITY_OWNER); null while a car the server made waits. */
    readonly owner: Player | null;
    /** Seat -> player for every occupied seat, the driver (seat 1) included. */
    readonly passengers: IVehiclePassenger;
    /** GET_VEHICLE_EXTRA_COLOURS. */
    pearlColor: number;
    /** GET_VEHICLE_PETROL_TANK_HEALTH, as engineHealth. Assigning (clamped to -4000..10000) sends SET_VEHICLE_PETROL_TANK_HEALTH to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    petrolTankHealth: number;
    /** Assigning teleports it (SET_ENTITY_COORDS through its owner), its heading kept. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Primary palette index from the owner, or 0 before its first report. Assigning sends `SET_VEHICLE_COLOURS`. Read the new colour after the owner reports it. */
    primaryColor: number;
    /** Its rotation (rot, from its owner's orientation) as a unit quaternion { x, y, z, w }, a new object on each read. Assigning sends the normalized quaternion to the owner. Reads return the requested rotation until the owner reports it, the command fails or three seconds pass. Then reads follow the game. */
    quaternion: { x: number; y: number; z: number; w: number };
    /** SET_VEHICLE_FIXED and SET_VEHICLE_DEFORMATION_FIXED on its owner. */
    repair(): Promise<NativeVehicleCommandOutcome>;
    /** The ordinary hand-overs again, or with disableMigration its current owner kept. */
    resetNetOwner(disableMigration?: boolean): Promise<NativeEntityControlOutcome>;
    /** The rocket boost recharge time a script set, seconds (0 before). Assigning (clamped to 0..1000) sends SET_SCRIPT_ROCKET_BOOST_RECHARGE_TIME to its owner. */
    rocketRefuelSpeed: number;
    /** roofState under its older name. */
    roofClosed: boolean;
    /** Whether the convertible roof is closed: what a script set (true before), since GTA's sync tree does not carry the roof. Assigning sends RAISE_CONVERTIBLE_ROOF or LOWER_CONVERTIBLE_ROOF to its owner. */
    roofState: boolean;
    /** Radians; GTA's GET_ENTITY_ROTATION gives degrees in steps of about 0.9 degrees. heading is in degrees. */
    readonly rot: Vector3;
    /** The top speed a script set, m/s (0: GTA's own). Assigning (clamped to 0..1000) sends SET_VEHICLE_MAX_SPEED to its owner. */
    scriptMaxSpeed: number;
    /** Secondary palette colour from its owner's appearance node (GET_VEHICLE_COLOURS); 0 until the server read it. Assigning a whole number 0..255 (else a RangeError) sends SET_VEHICLE_COLOURS to its owner, the primary colour kept. */
    secondaryColor: number;
    /** True for a car createNativeVehicle made; false for one a client made, a client script's car or a createNativeTrain carriage. */
    readonly serverMade: boolean;
    /** Applies appearance values written by getAppearanceDataBase64 of a legacy or native vehicle through this vehicle's own setters (owner commands, or values kept on the server where GTA has no native); a value it has no setter for is skipped. Another category or format throws a TypeError. */
    setAppearanceDataBase64(data: string): void;
    /** Stores health (0–100) for window 0–7 until the owner reports a change. Server-created vehicles receive it on a new creation after losing their owner. Current owners and client-created vehicles are unaffected. */
    setArmoredWindowHealth(windowId: number, health: number): void;
    /** Keeps 0..255 hits for armoured window 0..7 on the server, as setArmoredWindowHealth. GTA carries the hits of a window only while its health is below 100. */
    setArmoredWindowShootCount(windowId: number, count: number): void;
    /** Keeps VehicleBumperDamage 0..2 of bumper 0..1 on the server, as setArmoredWindowHealth. */
    setBumperDamageLevel(bumperId: number, level: number): void;
    /** Applies damage values written by getDamageStatusBase64 of a legacy or native vehicle through this vehicle's own setters (owner commands, or values kept on the server where GTA has no native); a value it has no setter for is skipped. Another category or format throws a TypeError. */
    setDamageStatusBase64(data: string): void;
    /** Updates visibility and transfers ownership when possible. A server-created entity whose owner loses visibility waits in the new dimension with its state and a new `netId`. Client-created vehicles keep their owner until another eligible client receives them. */
    setDimension(dimension: number): Promise<NativeEntityControlOutcome>;
    /** VehicleDoorState: 0 shuts the door (SET_VEHICLE_DOOR_SHUT), any other value opens it (SET_VEHICLE_DOOR_OPEN; GTA opens it fully). Doors 0..7. */
    setDoorState(door: number, state: number): Promise<NativeVehicleCommandOutcome>;
    /** SET_VEHICLE_ENGINE_ON on its owner; both flags default to true. */
    setEngineOn(on: boolean, instantly?: boolean, disableAutoStart?: boolean): Promise<NativeVehicleCommandOutcome>;
    /** SET_VEHICLE_EXTRA on its owner; "refused" where the model has no such extra. */
    setExtra(extraId: number, enabled: boolean): Promise<NativeVehicleCommandOutcome>;
    /** Applies gamestate values written by getGamestateDataBase64 of a legacy or native vehicle through this vehicle's own setters (owner commands, or values kept on the server where GTA has no native); a value it has no setter for is skipped. Another category or format throws a TypeError. */
    setGamestateDataBase64(data: string): void;
    /** Applies health values written by getHealthDataBase64 of a legacy or native vehicle through this vehicle's own setters (owner commands, or values kept on the server where GTA has no native); a value it has no setter for is skipped. Another category or format throws a TypeError. */
    setHealthDataBase64(data: string): void;
    /** Keeps light 0..21 broken or not on the server, as setArmoredWindowHealth. */
    setLightDamaged(lightId: number, damaged: boolean): void;
    /** This host's own metadata of it: no client sees it; metaChange fires on a change. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomVehicleMeta>): void;
    /** SET_VEHICLE_MOD on its owner. modIndex is 0..255 (else a RangeError): 0 is stock and GTA's mod n is n + 1. GTA needs the mod kit set first (modKit = 0). There is no getMod: the server reads no mod type/index from the tree. */
    setMod(modType: number, modIndex: number): Promise<NativeVehicleCommandOutcome>;
    /** Transfers ownership after client acknowledgement (1.5 s). `disableMigration` pins the owner. `not-native` indicates an incompatible player, `refused` an ineligible owner and `waiting` a server-created entity awaiting ownership. */
    setNetOwner(player: Player, disableMigration?: boolean): Promise<NativeEntityControlOutcome>;
    /** Keeps 0..255 bullet holes of part 0..5 on the server, as setArmoredWindowHealth. */
    setPartBulletHoles(partId: number, count: number): void;
    /** Keeps VehiclePartDamage 0..3 of part 0..5 on the server, as setArmoredWindowHealth. */
    setPartDamageLevel(partId: number, level: number): void;
    /** SET_ENTITY_COORDS on its owner, then SET_ENTITY_HEADING when a heading (degrees) is given. */
    setPosition(pos: Vector3Like, heading?: number): Promise<NativeVehicleCommandOutcome>;
    /** Applies script values written by getScriptDataBase64 of a legacy or native vehicle through this vehicle's own setters (owner commands, or values kept on the server where GTA has no native); a value it has no setter for is skipped. Another category or format throws a TypeError. */
    setScriptDataBase64(data: string): void;
    /** SET_VEHICLE_SEARCHLIGHT on its owner, as the legacy vehicle's clients run it: GTA aims the light itself, so the target (a valid entity or null, else a TypeError) is not used. */
    setSearchLightTo(entity: Entity | null, state: boolean): void;
    /** Keeps siren light 0..19 broken or not on the server, as setArmoredWindowHealth. */
    setSpecialLightDamaged(specialLightId: number, damaged: boolean): void;
    /** Changes `streamed` immediately. An outcome other than `"done"` restores the previous value unless it has changed again. */
    setStreamed(streamed: boolean): Promise<NativeEntityControlOutcome>;
    /** Sets streamingDistance; one the server made keeps it for each of its lifetimes. */
    setStreamingDistance(distance: number): Promise<NativeEntityControlOutcome>;
    /** Stream-synced metadata: the clients whose GTA has it now read it (getStreamSyncedMeta, streamSyncedMetaChange there). */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomVehicleStreamSyncedMeta>): void;
    /** Another name of setStreamSyncedMeta: the same function. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomVehicleStreamSyncedMeta>): void;
    /** Synced metadata: every client whose GTA has it reads it (getSyncedMeta, syncedMetaChange there), one that gets it later gets it with it; the getters here read the scripts' own values. Throws for a value that cannot be sent. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomVehicleSyncedMeta>): void;
    /** Another name of setSyncedMeta: the same function. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleSyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomVehicleSyncedMeta>): void;
    /** SET_VEHICLE_TIMED_EXPLOSION(car, the culprit's ped, state) on its owner. Enabling takes a valid player (else a TypeError); time is kept for timedExplosionTime only. */
    setTimedExplosion(state: boolean, culprit?: Player | null, time?: number): Promise<NativeVehicleCommandOutcome>;
    /** SET_TRAIN_CRUISE_SPEED on its owner, for the train's engine: the speed GTA's train keeps to, m/s, -100 to 100 (a negative one backwards). "refused" for a vehicle that is no train. */
    setTrainCruiseSpeed(speed: number): Promise<NativeVehicleCommandOutcome>;
    /** Overrides trainEngineId on the server. GTA links carriages only during train creation. After removal the next report supplies the link. An invalid vehicle throws a TypeError. */
    setTrainEngineId(vehicle: Vehicle | NativeVehicle | null): void;
    /** Overrides trainLinkedToBackwardId on the server. GTA links carriages only during train creation. After removal the next report supplies the link. An invalid vehicle throws a TypeError. */
    setTrainLinkedToBackwardId(vehicle: Vehicle | NativeVehicle | null): void;
    /** Overrides trainLinkedToForwardId on the server. GTA links carriages only during train creation. After removal the next report supplies the link. An invalid vehicle throws a TypeError. */
    setTrainLinkedToForwardId(vehicle: Vehicle | NativeVehicle | null): void;
    /** SET_TRAIN_SPEED on its owner, for the train's engine (any carriage names its train): m/s, -100 to 100; a negative speed runs the train backwards -- set the cruise speed the same way, or GTA brakes it back towards its cruise speed. "refused" for a vehicle that is no train. */
    setTrainSpeed(speed: number): Promise<NativeVehicleCommandOutcome>;
    /** SET_VEHICLE_WEAPON_RESTRICTED_AMMO on its owner: vehicle weapon 0..15, capacity -1 (unlimited) to 32767. */
    setWeaponCapacity(weaponIndex: number, capacity: number): Promise<NativeVehicleCommandOutcome>;
    /** SET_VEHICLE_TYRE_BURST (on the rim when the tyre is gone too) or, with false, SET_VEHICLE_TYRE_FIXED on its owner for wheel 0..7. */
    setWheelBurst(wheelId: number, state: boolean): Promise<NativeVehicleCommandOutcome>;
    /** Clamps the value to -10..10 and has its owner write it into wheel 0..7's memory, as the legacy vehicle's clients do: GTA has neither a native nor a node for it, so the owner's copy changes (its physics) and the other players' copies keep their own wheels. A new owner gets it again. */
    setWheelCamber(wheel: number, value: number): void;
    /** true breaks wheel 0..7 off on its owner with GTA's own break-off (alight if setWheelOnFire said so); GTA cannot put a wheel back, so false only changes the server's record and resolves to "refused". */
    setWheelDetached(wheelId: number, detached: boolean): Promise<NativeVehicleCommandOutcome>;
    /** false bursts the tyre of wheel 0..7 to the rim on its owner (SET_VEHICLE_TYRE_BURST onRim); true fixes it, burst if isWheelBurst says so. */
    setWheelHasTire(wheelId: number, state: boolean): Promise<NativeVehicleCommandOutcome>;
    /** Clamps the value to -100000..100000 and has its owner write it into wheel 0..7's memory, as the legacy vehicle's clients do: GTA has neither a native nor a node for it, so the owner's copy changes (its physics) and the other players' copies keep their own wheels. A new owner gets it again. */
    setWheelHealth(wheel: number, value: number): void;
    /** Clamps the value to -10..10 and has its owner write it into wheel 0..7's memory, as the legacy vehicle's clients do: GTA has neither a native nor a node for it, so the owner's copy changes (its physics) and the other players' copies keep their own wheels. A new owner gets it again. */
    setWheelHeight(wheel: number, value: number): void;
    /** Keeps wheel 0..7 alight or not on the server: GTA sets a wheel alight only as it breaks off (setWheelDetached). */
    setWheelOnFire(wheelId: number, onFire: boolean): void;
    /** Clamps the value to 0..10 and has its owner write it into wheel 0..7's memory, as the legacy vehicle's clients do: GTA has neither a native nor a node for it, so the owner's copy changes (its physics) and the other players' copies keep their own wheels. A new owner gets it again. */
    setWheelRimRadius(wheel: number, value: number): void;
    /** Clamps the value to -10..10 and has its owner write it into wheel 0..7's memory, as the legacy vehicle's clients do: GTA has neither a native nor a node for it, so the owner's copy changes (its physics) and the other players' copies keep their own wheels. A new owner gets it again. */
    setWheelTrackWidth(wheel: number, value: number): void;
    /** Clamps the value to 0..10 and has its owner write it into wheel 0..7's memory, as the legacy vehicle's clients do: GTA has neither a native nor a node for it, so the owner's copy changes (its physics) and the other players' copies keep their own wheels. A new owner gets it again. */
    setWheelTyreRadius(wheel: number, value: number): void;
    /** Clamps the value to 0..10 and has its owner write it into wheel 0..7's memory, as the legacy vehicle's clients do: GTA has neither a native nor a node for it, so the owner's copy changes (its physics) and the other players' copies keep their own wheels. A new owner gets it again. */
    setWheelTyreWidth(wheel: number, value: number): void;
    /** SMASH_VEHICLE_WINDOW (or FIX_VEHICLE_WINDOW with false) on its owner for window 0..7. Until the owner's node shows the change (at most 3 s) isWindowDamaged returns the value set, then what the game shows. */
    setWindowDamaged(windowId: number, damaged?: boolean): Promise<NativeVehicleCommandOutcome>;
    /** ROLL_DOWN_WINDOW (or ROLL_UP_WINDOW with false) on its owner for window 0..7. */
    setWindowOpened(windowId: number, state: boolean): Promise<NativeVehicleCommandOutcome>;
    /** Whether its siren is on, from its owner's game state node (IS_VEHICLE_SIREN_ON); vehicleSiren tells the change. Assigning sends SET_VEHICLE_SIREN to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    sirenActive: boolean;
    /** The angle of its front wheels in degrees, from its owner's steering node; 0 before it came. A change under 1 degree waits for the next record. */
    readonly steeringAngle: number;
    /** Whether players other than its owner get it; true by default. Assigning false takes it from every player but its owner, whose GTA simulates it, until it is true again. */
    streamed: boolean;
    /** Metres within which players see it, in place of the server's; 0 is the server's. Assigning sends it (0..20000, as the legacy entities'). */
    streamingDistance: number;
    /** The player setTimedExplosion named, while connected; null for none. */
    readonly timedExplosionCulprit: Player | null;
    /** The time setTimedExplosion was given; GTA's timer has no length, so the game does not use it. */
    readonly timedExplosionTime: number;
    /** When its owner captured the last update the server accepted, in the server's clock (ms), as of the last record the host got: a record goes on a change, not on every update. 0 before one. */
    readonly timestamp: number;
    /** Its tyre smoke colour from its owner's appearance node, alpha 255; GTA's default white before the node came. Assigning sends SET_VEHICLE_TYRE_SMOKE_COLOR ({r, g, b}) to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    tireSmokeColor: RGBA;
    /** TOGGLE_VEHICLE_MOD on its owner (turbo 18, tyre smoke 20, xenon 22). */
    toggleMod(modType: number, enabled: boolean): Promise<NativeVehicleCommandOutcome>;
    /** A train carriage's place in its train and the train's state, as the server natives read it; null for any other vehicle, or until its owner's train node arrived. */
    readonly train: NativeTrainState | null;
    /** This carriage's index in its train (GET_TRAIN_CARRIAGE_INDEX), a signed byte (-128..127; -1 none). From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainCarriageConfigIndex: number;
    /** The train's config index in trains.xml, a signed byte (-128..127; -1 none). From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainConfigIndex: number;
    /** The cruise speed in m/s its owner's train node reports, 0 for a vehicle that is no train. Assigning it is setTrainCruiseSpeed. */
    trainCruiseSpeed: number;
    /** GET_TRAIN_DIRECTION. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainDirection: boolean;
    /** Its distance along the track from the engine, in metres. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainDistanceFromEngine: number;
    /** Its train's engine (itself for the engine) from its owner's train node (CTrainGameStateDataNode) or a server override. Returns null when absent or removed. */
    readonly trainEngineId: Vehicle | NativeVehicle | null;
    /** Whether its doors are held open. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainForceDoorsOpen: boolean;
    /** The carriage behind it from its owner's train node (CTrainGameStateDataNode) or a server override. Returns null when absent or removed. */
    readonly trainLinkedToBackwardId: Vehicle | NativeVehicle | null;
    /** The carriage in front of it from its owner's train node (CTrainGameStateDataNode) or a server override. Returns null when absent or removed. */
    readonly trainLinkedToForwardId: Vehicle | NativeVehicle | null;
    /** Whether its train has passenger carriages. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainPassengerCarriages: boolean;
    /** Whether GTA draws it derailed, from its owner's train node (CTrainGameStateDataNode); false for a vehicle that is no train carriage. Assigning sends SET_RENDER_TRAIN_AS_DERAILED to its owner (nothing for a vehicle that is no train). Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    trainRenderDerailed: boolean;
    /** The track: 0 the main line, 3 the metro. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainTrackId: number;
    /** The first flag the node leaves unnamed, in its bit order: allowRemovalByPopulation. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainUnk1: boolean;
    /** The second unnamed flag: whether it stops at stations (DOES_TRAIN_STOP_AT_STATIONS). From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainUnk2: boolean;
    /** The third unnamed flag: high precision blending. From its owner's train node (CTrainGameStateDataNode); false, 0 or null for a vehicle that is no train carriage. Setting it keeps the value on the server, which this getter returns from then on: GTA has no native for it, so the car in the game does not change. */
    trainUnk3: boolean;
    /** BaseObjectType.Vehicle (1), as any Vehicle. */
    readonly type: number;
    /** False during `destroy()` and after removal. A refusal restores `true` if the entity still exists. */
    readonly valid: boolean;
    /** GET_VEHICLE_TYPE. */
    readonly vehicleType: "automobile" | "bike" | "boat" | "heli" | "plane" | "submarine" | "trailer" | "train" | "unknown";
    /** Its velocity in m/s, from its owner's velocity node (1/16 m/s steps), a new Vector3 on each read. A change under 0.5 m/s waits for the next record. */
    readonly velocity: Vector3;
    /** Whether it is visible, from its owner's physical game state node (IS_ENTITY_VISIBLE); true before it came. Assigning sends SET_ENTITY_VISIBLE to its owner. Until the owner's node shows the change (at most 3 s) this getter returns the value set, then what the game shows. */
    visible: boolean;
    /** Wheel palette colour from its owner's appearance node (GET_VEHICLE_EXTRA_COLOURS); 0 until the server read it. Assigning a whole number 0..255 (else a RangeError) sends SET_VEHICLE_EXTRA_COLOURS to its owner, the pearl colour kept. */
    wheelColor: number;
    /** -1 for none (GET_VEHICLE_WINDOW_TINT). */
    windowTint: number;
}

export const NumberPlateStyle: {
    readonly "0": "BlueWhite";
    readonly "1": "YellowBlack";
    readonly "2": "YellowBlue";
    readonly "3": "BlueWhite2";
    readonly "4": "BlueWhite3";
    readonly "5": "Yankton";
    readonly BlueWhite: 0;
    readonly BlueWhite2: 3;
    readonly BlueWhite3: 4;
    readonly Yankton: 5;
    readonly YellowBlack: 1;
    readonly YellowBlue: 2;
};

export class Object {
    /** Runtime-created object. Use `await varion.createObject(model, pos, rot)`. */
    private constructor();
    /** Every valid object of the old path (varion.createObject). A new array on each read. */
    static readonly all: Object[];
    /** How many objects Object.all holds now. */
    static readonly count: number;
    /** The valid object of that network id; null for none. */
    static getByID(id: number): Object | null;
    /** Asks the clients that have it, and its owner, to activate its physics; once its physics is active a player in reach may own it. Throws for a removed object. */
    activatePhysics(): void;
    /** Opacity 0..255, 255 by default. Assigning is clamped to 0..255 and truncated and sent to the clients that have it. */
    alpha: number;
    /** Whether attachTo attached it and it still is, by this host's record: false after detach() and once its parent is gone, as the server then detaches it itself. */
    readonly attached: boolean;
    /** The parent attachTo attached it to, while it is attached: null before an attach, after detach() and once that parent is gone (the server then detaches it itself). */
    readonly attachedTo: Player | Vehicle | Ped | Object | null;
    /** Use degrees with an optional offset in metres. The seven-argument form uses radians, inverted fixed rotation, ownBone 0 and entityBone 0 for players or peds. Invalid targets, bone names and native vehicle or ped parents throw. Server refusal rejects the promise. */
    attachTo(parent: Entity, boneIndex?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRotation?: boolean): Promise<boolean>;
    attachTo(parent: Entity, entityBone: number, ownBone: number, pos: Vector3Like, rot: Vector3Like, enableCollisions: boolean, noFixedRotation: boolean): Promise<boolean>;
    /** Whether it collides, by the server's record (true by default). Assigning sends it to the clients that have it; for one that is gone it throws. */
    collision: boolean;
    /** Removes the key from this host's own metadata: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `streamSyncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name of deleteStreamSyncedMeta: the same function. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `syncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name of deleteSyncedMeta: the same function. */
    deleteSyncedMetaData(key: string): boolean;
    /** Sets `valid` to `false` immediately. Await `true` for server confirmation. A refusal restores `valid` and returns `false`. A second call while waiting returns `false`. After removal only `id` and `valid` remain readable, and another `destroy()` throws `Invalid base object`. */
    destroy(): Promise<boolean>;
    /** Detaches it and resolves true once the server started the detach; false when it was not attached on the server or is invalid. On true this host's record (attached, attachedTo) clears; rejects when the server does not answer in 5 s. */
    detach(): Promise<boolean>;
    /** The dimension it is in (0 by default). Assigning a 32-bit integer (else a RangeError; the fraction is dropped) moves it there and takes its owner away. */
    dimension: number;
    /** Whether it is frozen in place, by the server's record (false by default). Assigning sends it to the clients that have it; freezing also takes its owner away, so the server alone places it. */
    frozen: boolean;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of this host's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setStreamSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMeta: the same function. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntityStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMetaKeys: the same function. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys setStreamSyncedMeta stored, as this host keeps them. */
    getStreamSyncedMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** Another name of getSyncedMeta: the same function. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomEntitySyncedMeta, K>;
    /** Another name of getSyncedMetaKeys: the same function. */
    getSyncedMetaDataKeys(): string[];
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** Whether this host's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key, as this host keeps them. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Another name of hasStreamSyncedMeta: the same function. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key, as this host keeps them. */
    hasSyncedMeta(key: string): boolean;
    /** Another name of hasSyncedMeta: the same function. */
    hasSyncedMetaData(key: string): boolean;
    /** Its network id, which clients know it by; after it is removed, a new entity may get the same id. */
    readonly id: number;
    /** Set to `true` to remove the owner and disable migration. The server controls the position until you set it to `false` to allow owner assignment again. A fixed player owner does not count as static. */
    isStaticEntity: boolean;
    /** Always "object". */
    readonly kind: "object";
    /** LOD distance 0..65535, 100 by default. Assigning is clamped to 0..65535 and truncated and sent to the clients that have it. */
    lodDistance: number;
    /** Its model hash. Assigning a name (hashed) or a 32-bit hash makes the clients that have it get it anew with the new model; an empty name or a non-integer throws a TypeError, 0 a RangeError, and nothing changes. */
    get model(): number;
    set model(value: number | string);
    /** The player whose client simulates it, by the server's last record; null with none. It changes when the server hands it over (netOwnerChange; setNetOwner does not change it before that) and at once with resetNetOwner. */
    readonly netOwner: Player | null;
    /** True while a script keeps its owner from changing (setNetOwner or resetNetOwner with disableMigration), by the server's record. */
    readonly netOwnershipDisabled: boolean;
    /** Asks the clients that have it, and its owner, to place it properly on the ground. Throws for a removed object. */
    placeOnGroundProperly(): void;
    /** Its position as the server last synced it. Assigning moves it on the server and the clients that have it: a component that is not a finite number throws a TypeError, and one beyond 100000 m a RangeError; nothing moves then. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Takes its owner away: without disableMigration the ordinary hand-overs give it to a player again, with it the server alone places it. netOwner reads null at once; a removed entity is ignored. */
    resetNetOwner(disableMigration?: boolean): void;
    /** Its rotation in radians, as the server last synced it. Assigning sets it on the server and the clients that have it: non-finite components become 0, and the server ignores a rotation with a component beyond 36000. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** The same as rot (radians): reading gives rot, assigning assigns it. */
    get rotation(): Vector3;
    set rotation(value: Vector3Like);
    /** The size clients draw it at: 1 is GTA's own, 2 twice as large, from 0.1 to 10. Assigning sends it to every client that has the object, and to the ones that get it later; a value out of the range throws a RangeError. The object is sized around its origin, the zero point of its model. Only the drawing changes: its collision body stays as at size 1, and its position reads the same. */
    scale: number;
    /** Stores a value under the key in this host's own metadata, which no client sees; an object alone sets each of its keys. metaChange fires unless the value is the same (Object.is); the key is turned into a string. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Requests ownership, optionally blocking migration. Watch `netOwnerChange` for confirmation. The server may skip distant, unspawned or dead players and those in another dimension. A removed entity or invalid player throws. */
    setNetOwner(player: Player, disableMigration?: boolean): void;
    /** Clients receive the value when they stream in the entity. Fires `streamSyncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomEntityStreamSyncedMeta>): void;
    /** Another name of setStreamSyncedMeta: the same function. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomEntityStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomEntityStreamSyncedMeta>): void;
    /** Sends the value to all connected clients. Fires `syncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntitySyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomEntitySyncedMeta>): void;
    /** Another name of setSyncedMeta: the same function. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomEntitySyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomEntitySyncedMeta>): void;
    /** Whether clients may have it at all (true by default). Assigning false takes it from every client and takes its owner away; true lets clients in range get it again; an equal value sends nothing. */
    streamed: boolean;
    /** Metres within which clients get it; 0 (the default) is the server's distance. Assigning is clamped to 0..20000 with the fraction dropped; an equal value sends nothing. */
    streamingDistance: number;
    /** Texture variation 0..255, 0 by default. Assigning is clamped to 0..255 and truncated and sent to the clients that have it. */
    textureVariation: number;
    /** The server's time in milliseconds (unsigned 32-bit) of the last state the host got for it; 0 until the first one. */
    readonly timestamp: number;
    /** BaseObjectType.Object (3). */
    readonly type: number;
    /** False from destroy() on (true again if the server refused the removal) and once the server removed it; changes to it then throw an Error. */
    readonly valid: boolean;
    /** Whether clients show it, by the server's record (true by default); assigning sends it to the clients that have it, and throws for a removed one. */
    visible: boolean;
}

export class Ped {
    /** Runtime-created NPC. Use `await varion.createNativePed(model, pos, heading)`. */
    private constructor();
    /** instanceof Ped holds for every Ped and every NativePed. */
    static [Symbol.hasInstance](value: unknown): value is Ped | NativePed;
    /** Every valid old-path ped, then every valid NPC createNativePed made. A new array on each read. */
    static readonly all: (Ped | NativePed)[];
    /** How many peds Ped.all holds now, native NPCs included. */
    static readonly count: number;
    /** The valid old-path ped of that network id, else the native NPC of that script id; null for none. */
    static getByID(id: number): Ped | NativePed | null;
    /** Armour by the server's record, 0 by default. Assigning is clamped to 0..100 and truncated and reaches clients with the server's next state of the ped; pedHeal fires when it rose. */
    armour: number;
    /** Whether attachTo attached it and it still is, by this host's record: false after detach() and once its parent is gone, as the server then detaches it itself. */
    readonly attached: boolean;
    /** The parent attachTo attached it to, while it is attached: null before an attach, after detach() and once that parent is gone (the server then detaches it itself). */
    readonly attachedTo: Player | Vehicle | Ped | Object | null;
    /** Use degrees with an optional offset in metres. The seven-argument form uses radians, inverted fixed rotation, ownBone 0 and entityBone 0 for players or peds. Invalid targets, bone names and native vehicle or ped parents throw. Server refusal rejects the promise. */
    attachTo(parent: Entity, boneIndex?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRotation?: boolean): Promise<boolean>;
    attachTo(parent: Entity, entityBone: number, ownBone: number, pos: Vector3Like, rot: Vector3Like, enableCollisions: boolean, noFixedRotation: boolean): Promise<boolean>;
    /** Visual front-to-back multiplier, 0.85–1.15. Defaults to 1. Clients see the change when they stream this entity. */
    bodyDepth: number;
    /** Body shape on supported freemode models, 0.85–1.15. Defaults to 1. Independent of width and depth. Clients see the change when they stream this entity. */
    bodyShape: number;
    /** Visual width multiplier, 0.85–1.15. Defaults to 1. Clients see the change when they stream this entity. */
    bodyWidth: number;
    /** Whether it collides, by the server's record (true by default). Assigning sends it to the clients that have it; for one that is gone it throws. */
    collision: boolean;
    /** The weapon hash it holds by the server's record, 0 by default. Assigning takes a hash (as an unsigned 32-bit number) or a weapon name, hashed as varion.hash does. */
    currentWeapon: number;
    /** Removes the key from this host's own metadata: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `streamSyncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name of deleteStreamSyncedMeta: the same function. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `syncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name of deleteSyncedMeta: the same function. */
    deleteSyncedMetaData(key: string): boolean;
    /** Sets `valid` to `false` immediately. Await `true` for server confirmation. A refusal restores `valid` and returns `false`. A second call while waiting returns `false`. After removal only `id` and `valid` remain readable, and another `destroy()` throws `Invalid base object`. */
    destroy(): Promise<boolean>;
    /** Detaches it and resolves true once the server started the detach; false when it was not attached on the server or is invalid. On true this host's record (attached, attachedTo) clears; rejects when the server does not answer in 5 s. */
    detach(): Promise<boolean>;
    /** The dimension it is in (0 by default). Assigning a 32-bit integer (else a RangeError; the fraction is dropped) moves it there and takes its owner away. */
    dimension: number;
    /** Whether it is frozen in place, by the server's record (false by default). Assigning sends it to the clients that have it; freezing also takes its owner away, so the server alone places it. */
    frozen: boolean;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomEntityMeta, K>;
    /** The keys of this host's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setStreamSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMeta: the same function. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMetaKeys: the same function. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys setStreamSyncedMeta stored, as this host keeps them. */
    getStreamSyncedMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** Another name of getSyncedMeta: the same function. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPedSyncedMeta, K>;
    /** Another name of getSyncedMetaKeys: the same function. */
    getSyncedMetaDataKeys(): string[];
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** Whether this host's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key, as this host keeps them. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Another name of hasStreamSyncedMeta: the same function. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key, as this host keeps them. */
    hasSyncedMeta(key: string): boolean;
    /** Another name of hasSyncedMeta: the same function. */
    hasSyncedMetaData(key: string): boolean;
    /** Health by the server's record, 200 by default. Assigning is clamped to 0..65535 and truncated (the server then caps it at maxHealth) and reaches clients with the server's next state of the ped; pedHeal fires when it rose. */
    health: number;
    /** Its network id, which clients know it by; after it is removed, a new entity may get the same id. */
    readonly id: number;
    /** Set to `true` to remove the owner and disable migration. The server controls the position until you set it to `false` to allow owner assignment again. A fixed player owner does not count as static. */
    isStaticEntity: boolean;
    /** Always "ped", a native NPC's too. */
    readonly kind: "ped";
    /** Maximum health by the server's record, 200 by default. Assigning is clamped to 1..65535 and truncated; a higher health drops to it. */
    maxHealth: number;
    /** Its model hash. Assigning a name (hashed) or a 32-bit hash makes the clients that have it get it anew with the new model; an empty name or a non-integer throws a TypeError, 0 a RangeError, and nothing changes. */
    get model(): number;
    set model(value: number | string);
    /** The player whose client simulates it, by the server's last record; null with none. It changes when the server hands it over (netOwnerChange; setNetOwner does not change it before that) and at once with resetNetOwner. */
    readonly netOwner: Player | null;
    /** True while a script keeps its owner from changing (setNetOwner or resetNetOwner with disableMigration), by the server's record. */
    readonly netOwnershipDisabled: boolean;
    /** Its position as the server last synced it. Assigning moves it on the server and the clients that have it: a component that is not a finite number throws a TypeError, and one beyond 100000 m a RangeError; nothing moves then. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Takes its owner away: without disableMigration the ordinary hand-overs give it to a player again, with it the server alone places it. netOwner reads null at once; a removed entity is ignored. */
    resetNetOwner(disableMigration?: boolean): void;
    /** Its rotation in radians, as the server last synced it. Assigning sets it on the server and the clients that have it: non-finite components become 0, and the server ignores a rotation with a component beyond 36000. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** The same as rot (radians): reading gives rot, assigning assigns it. */
    get rotation(): Vector3;
    set rotation(value: Vector3Like);
    /** Visual height multiplier, 0.1–10. Defaults to 1. Keeps bodyWidth, bodyDepth and bodyShape unchanged. Values outside this range throw RangeError. Clients see this setting when they stream the entity. */
    scale: number;
    /** Sets height (0.1–10), width, depth and optional shape (0.85–1.15) together. Omitting shape resets it to 1. parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. An out-of-range value throws RangeError before any change. Collision stays unchanged. Clients see the change when they stream this entity. */
    setBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** Stores a value under the key in this host's own metadata, which no client sees; an object alone sets each of its keys. metaChange fires unless the value is the same (Object.is); the key is turned into a string. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomEntityMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomEntityMeta>): void;
    /** Requests ownership, optionally blocking migration. Watch `netOwnerChange` for confirmation. The server may skip distant, unspawned or dead players and those in another dimension. A removed entity or invalid player throws. */
    setNetOwner(player: Player, disableMigration?: boolean): void;
    /** Clients receive the value when they stream in the entity. Fires `streamSyncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPedStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomPedStreamSyncedMeta>): void;
    /** Another name of setStreamSyncedMeta: the same function. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPedStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomPedStreamSyncedMeta>): void;
    /** Sends the value to all connected clients. Fires `syncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPedSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomPedSyncedMeta>): void;
    /** Another name of setSyncedMeta: the same function. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPedSyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomPedSyncedMeta>): void;
    /** Whether clients may have it at all (true by default). Assigning false takes it from every client and takes its owner away; true lets clients in range get it again; an equal value sends nothing. */
    streamed: boolean;
    /** Metres within which clients get it; 0 (the default) is the server's distance. Assigning is clamped to 0..20000 with the fraction dropped; an equal value sends nothing. */
    streamingDistance: number;
    /** The server's time in milliseconds (unsigned 32-bit) of the last state the host got for it; 0 until the first one. */
    readonly timestamp: number;
    /** BaseObjectType.Ped (2), a native NPC's too. */
    readonly type: number;
    /** False from destroy() on (true again if the server refused the removal) and once the server removed it; changes to it then throw an Error. */
    readonly valid: boolean;
    /** Whether clients show it, by the server's record (true by default); assigning sends it to the clients that have it, and throws for a removed one. */
    visible: boolean;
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

export const PedModelInfo: {
    /** A ped model of the built-in GTA catalog by hash or name (hashed): name, ped type, DLC, default unarmed weapon, movement clip set and bones; the same frozen object on each call. Throws Error for a model the catalog lacks. */
    get(model: number | string): IPedModel;
};

export const Permission: {
    readonly "0": "NONE";
    readonly "1": "SCREEN_CAPTURE";
    readonly "2": "WEBRTC";
    readonly "3": "CLIPBOARD_ACCESS";
    readonly "4": "EXTENDED_VOICE_API";
    readonly "5": "All";
    readonly All: 5;
    readonly CLIPBOARD_ACCESS: 3;
    readonly EXTENDED_VOICE_API: 4;
    readonly NONE: 0;
    readonly SCREEN_CAPTURE: 1;
    readonly WEBRTC: 2;
};

export class Player {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every connected player; a new array on each read. */
    static readonly all: Player[];
    /** How many players are connected. */
    static readonly count: number;
    /** The connected player with this id (converted with Number), or null. */
    static getByID(id: number): Player | null;
    /** The first connected player whose name equals it exactly (case matters), or null. */
    static getByName(name: string): Player | null;
    /** The same as Player.getByID. */
    static getByRemoteID(id: number): Player | null;
    /** Adds a tattoo or badge for the player and those who see them: collection and overlay by name (hashed) or hash, count copies (1–32), at most 32 decorations in all; a zero hash is ignored, as the server ignores it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    addDecoration(collection: number | string, overlay: number | string, count?: number): void;
    /** Adds a component, given by name (hashed) or hash, to a weapon he has; nothing for a weapon he lacks, a component he has or past 8 components. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    addWeaponComponent(weapon: number | string, component: number | string): void;
    /** The server's id of this player's admission, a uint64 as decimal text. Every player call carries it; a reconnect is a new admission and a new Player. */
    readonly admissionEpoch: string;
    /** The point where the player's crosshair meets the world while he aims or fires, up to 1000 m along the camera view. With an entity target, returns a zero vector. See `entityAimOffset`. */
    readonly aimPos: Vector3;
    /** Ammo of the weapon in his hands: 0–65535 as his client reports; after the server changes that ammo type, its count (-1: infinite). */
    readonly ammo: number;
    /** His armour from the server's record; assigning truncates to 0–65535, and the server keeps it within maxArmour and tells his client. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    armour: number;
    /** Whether attachTo attached him and he still is, by this host's record: false after detach() and once his parent is gone, as the server then detaches him itself. */
    readonly attached: boolean;
    /** What attachTo attached him to, while he is attached: null before an attach, after detach() and once that parent is gone (the server then detaches him itself). */
    readonly attachedTo: Player | Vehicle | Ped | Object | null;
    /** Use degrees with an optional offset in metres. The seven-argument form uses radians, inverted fixed rotation, ownBone 0 and entityBone 0 for players or peds. Invalid targets, bone names and native vehicle or ped parents throw. Server refusal rejects the promise. */
    attachTo(parent: Entity, boneIndex?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRotation?: boolean): Promise<boolean>;
    attachTo(parent: Entity, entityBone: number, ownBone: number, pos: Vector3Like, rot: Vector3Like, enableCollisions: boolean, noFixedRotation: boolean): Promise<boolean>;
    /** The token the client got from the server's early-auth page (useEarlyAuth); empty without one. */
    readonly authToken: string;
    /** Visual front-to-back multiplier, 0.85–1.15. Defaults to 1. Clients see the change when they stream this entity. */
    bodyDepth: number;
    /** Body shape on supported freemode models, 0.85–1.15. Defaults to 1. Independent of width and depth. Clients see the change when they stream this entity. */
    bodyShape: number;
    /** Visual width multiplier, 0.85–1.15. Defaults to 1. Clients see the change when they stream this entity. */
    bodyWidth: number;
    /** Clears the blood damage of his ped on his own client. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    clearBloodDamage(): void;
    /** Resets clothing component 0–11 to drawable 0, texture 0, palette 0. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    clearClothes(component: number): void;
    /** Removes all his decorations. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    clearDecorations(): void;
    /** Removes the prop of slot 0–9. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    clearProp(component: number): void;
    /** Clears his ped's tasks (CLEAR_PED_TASKS) on his client and for the players who see him, ending what playAnimation started. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    clearTasks(): void;
    /** The cloud check of the player's identity, a CloudAuthResult: 0 verified, 1 nothing checked (no cloud auth or no ticket), 2 refused. A value the server did not send reads 1. */
    readonly cloudAuthResult: number;
    /** The Varion account id the player's client sent, '' without one. It is verified only when cloudAuthResult is 0 (server.toml useCloudAuth = true); otherwise a client can send any id. */
    readonly cloudID: string;
    /** Whether his ped collides (true by default) for him and the players who see him; assigning sends it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    collision: boolean;
    /** The same as valid: true while this object is the connected player of its id. */
    readonly connected: boolean;
    /** The F8 console this player has: "player" (the lines written for players and the commands meant for them), "developer" (everything: engine states, script errors with their files, the developer's commands) or "off". A player whose game runs on the server's own PC has "developer"; any other has what server.toml playerConsole gives (left out: "player"). A script assigns another; assigning null takes that back. The platform knows no roles: who is a developer here is the server's to say. */
    get consoleAccess(): "off" | "player" | "developer";
    set consoleAccess(value: "off" | "player" | "developer" | null);
    /** The hash of the dictionary of the animation his client reports: the one its engine last started on his ped -- this server's playAnimation, or a client script's TASK_PLAY_ANIM -- while GTA still plays it, 0 otherwise. An animation GTA started itself (a scenario, a reaction) reads 0: GTA has no native that names the playing clip. */
    readonly currentAnimationDict: number;
    /** The hash of the name of the animation his client reports: the one its engine last started on his ped -- this server's playAnimation, or a client script's TASK_PLAY_ANIM -- while GTA still plays it, 0 otherwise. An animation GTA started itself (a scenario, a reaction) reads 0: GTA has no native that names the playing clip. */
    readonly currentAnimationName: number;
    /** The interior id as his client reports, 0 outside; playerInteriorChange fires on a change. */
    readonly currentInterior: number;
    /** The weapon hash the player holds. Assigning (a hash or a name) selects a weapon the player has, or fists (weapon_unarmed): no ammo is added; a weapon the player does not have is not given (logged) -- giveWeapon gives one. A read right after the assignment returns the weapon just selected. */
    get currentWeapon(): number;
    set currentWeapon(value: number | string);
    /** The component hashes this host's record has for the weapon in his hands (addWeaponComponent); a new array on each read. */
    readonly currentWeaponComponents: number[];
    /** The tint this host's record has for the weapon in his hands (setWeaponTintIndex); 0 without one. */
    readonly currentWeaponTintIndex: number;
    /** Removes a key of his local metadata, at his client too; false when it was not set. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    deleteLocalMeta(key: string): boolean;
    /** Removes a key of his own metadata; false when it was not set. metaChange fires with value undefined. */
    deleteMeta(key: string): boolean;
    /** Removes a key of his stream-synced metadata, at the clients too; false when it was not set. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name for deleteStreamSyncedMeta. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes a key of his synced metadata, at the clients too; false when it was not set. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name for deleteSyncedMeta. */
    deleteSyncedMetaData(key: string): boolean;
    /** Takes his body out of the world: his client removes the ped, the others stream him out, his seat and what he owns are released, isSpawned turns false; ignored when he is not spawned. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    despawn(): void;
    /** Detaches him from what attachTo attached him to; false when he is not attached or has left. Rejects after 5 s without an answer. */
    detach(): Promise<boolean>;
    /** The dimension the player is in; assigning a 32-bit integer (else a RangeError; the fraction is dropped) moves the player there. */
    dimension: number;
    /** Always "0": the client's join request carries no Discord id, so the server has none to give. */
    readonly discordID: string;
    /** Sends an event to this player's client (onServer there), reliably; a Player, Vehicle, Ped or Object among the arguments arrives as the client's own object of that id (null where it has none). A value that cannot be sent throws, as does a player who left; an event over server.toml maxServerScriptEventSize, or with more than 65,536 values (arrays, objects and their elements all count), is dropped with a warning. */
    emit<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** As emit, but a Map, Set, Date, BigInt, undefined, NaN and the infinities arrive as they left; a cycle, or more than 15 objects, arrays or Sets inside one another (10 Maps), throws here. */
    emitRaw<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** Calls an RPC his client registered and resolves to its answer. Rejects with the text of the client's error (a string); with an Error after 10 s, when he leaves, or for arguments that cannot be sent. Throws at once for a player who left; before playerReady it waits and is sent then, in call order, and the 10 s start there. */
    emitRpc<K extends string>(rpcName: K, ...args: CustomEventArgs<ICustomServerClientRpc, K>): Promise<CustomRpcResult<ICustomServerClientRpc, K>>;
    /** As emit, but over the unreliable channel: the event may be lost or arrive out of order. Arguments that cannot be sent, or a player who left, throw; before playerReady it waits and is sent then, in call order. */
    emitUnreliable<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** The player or entity he aims at, as his client reports while he aims or shoots; null for none or one this host does not know. */
    readonly entityAimingAt: Player | Vehicle | Ped | Object | VirtualEntity | NativeVehicle | NativePed | null;
    /** The original point reported by the client minus the target position. Without an entity target the offset is zero. */
    readonly entityAimOffset: Vector3;
    /** True while his weapon's flashlight is on, as his client reports; the same as isFlashlightActive. */
    readonly flashlightActive: boolean;
    /** Not a speed: how he moves, 0 standing, 1 walking, 2 running, 3 sprinting, as his client reports (GTA's move blend ratio, which the client API reads the same way); his speed is the length of velocity. */
    readonly forwardSpeed: number;
    /** Whether his ped is frozen in place (false by default) for him and the players who see him; assigning sends it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    frozen: boolean;
    /** The ammo of an ammo type (an AMMO_* hash or name; getAmmoHashForWeaponHash gives a weapon's) as the server last knew it; 0 for an unknown type, -1 for infinite. */
    getAmmo(ammoType: number | string): number;
    /** The flags setAmmoFlags last set for that ammo type (a hash, or a name hashed as varion.hash) on this player, as this host keeps them; all false when never set. Not read from the game. */
    getAmmoFlags(ammoHash: string | number): IAmmoFlags;
    /** Returns the configured limit; 0 if no override was set. */
    getAmmoMax(ammoHash: string | number): number;
    /** Returns the configured limit; 0 if no override was set. */
    getAmmoMax100(ammoHash: string | number): number;
    /** Returns the configured limit; 0 if no override was set. */
    getAmmoMax50(ammoHash: string | number): number;
    /** The special type setAmmoSpecialType last set for that ammo type on this player, as this host keeps it; 0 when never set. Not read from the game. */
    getAmmoSpecialType(ammoHash: string | number): number;
    /** A copy of what this host set for clothing component 0–11 (dlc or collection when set that way); null for another component. */
    getClothes(component: number): (ICloth & { dlc?: number; collection?: string }) | null;
    /** The decorations this host gave the player, as hashes: one entry per decoration with count, how many copies it has. */
    getDecorations(): IDecoration[];
    /** What this host set for clothing component 0–11 with its DLC hash (0 when not set by setDlcClothes); null for another component. */
    getDlcClothes(component: number): IDlcCloth | null;
    /** What this host set for prop slot 0–9 with its DLC hash (0 when not set by setDlcProp); null for another slot. */
    getDlcProp(component: number): IDlcProp | null;
    /** The eye colour this host set (setEyeColor), 0–255; 0 before one. */
    getEyeColor(): number;
    /** The scale this host set for face feature 0–19; 0 when unset or out of range. */
    getFaceFeatureScale(index: number): number;
    /** The hair colour this host set; 0 before one. */
    getHairColor(): number;
    /** The hair highlight colour this host set; 0 before one. */
    getHairHighlightColor(): number;
    /** A copy of the head blend this host last set (setHeadBlendData); every field 0 before one. */
    getHeadBlendData(): IHeadBlendData;
    /** A copy of the palette colour this host set (alpha 255); RGBA 0, 0, 0, 0 when unset. */
    getHeadBlendPaletteColor(paletteId: number): RGBA;
    /** A copy of what this host set for head overlay 0–12 (index 255: none); null for another overlay. */
    getHeadOverlay(overlayID: number): IHeadOverlay | null;
    /** A value of his local metadata as this host set it; undefined when unset. */
    getLocalMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerLocalMeta, K>;
    /** The keys of his local metadata. */
    getLocalMetaKeys(): string[];
    /** A value of his own metadata (setMeta); undefined when unset. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerMeta, K>;
    /** Another name for getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys of his own metadata. */
    getMetaKeys(): string[];
    /** A copy of what this host set for prop slot 0–9 (drawable -1: none); null for another slot. */
    getProp(component: number): (IProp & { dlc?: number; collection?: string; attach?: boolean }) | null;
    /** A value of his stream-synced metadata as this host set it; undefined when unset. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>;
    /** Another name for getStreamSyncedMeta. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>;
    /** Another name for getStreamSyncedMetaKeys. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys of his stream-synced metadata. */
    getStreamSyncedMetaKeys(): string[];
    /** A value of his synced metadata as this host set it; undefined when unset. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** Another name for getSyncedMeta. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomPlayerSyncedMeta, K>;
    /** Another name for getSyncedMetaKeys. */
    getSyncedMetaDataKeys(): string[];
    /** The keys of his synced metadata. */
    getSyncedMetaKeys(): string[];
    /** The ammo of the weapon's ammo type as the server last knew it; 0 when he lacks the weapon, -1 for a melee weapon or infinite ammo. */
    getWeaponAmmo(weapon: number | string): number;
    /** Gives a weapon by name (hashed) or hash and adds ammo to its ammo type (truncated; negative: infinite ammo); equipNow (true by default) puts it in their hands, and currentWeapon reads it at once. Weapon 0 is ignored, as the server ignores it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    giveWeapon(weapon: number | string, ammo?: number, equipNow?: boolean): void;
    /** Whether his local metadata has the key. */
    hasLocalMeta(key: string): boolean;
    /** Whether his own metadata has the key. */
    hasMeta(key: string): boolean;
    /** Whether his stream-synced metadata has the key. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Another name for hasStreamSyncedMeta. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether his synced metadata has the key. */
    hasSyncedMeta(key: string): boolean;
    /** Another name for hasSyncedMeta. */
    hasSyncedMetaData(key: string): boolean;
    /** Whether this host's record has the weapon: one giveWeapon gave or his client reported in his hands. */
    hasWeapon(weapon: number | string): boolean;
    /** Whether this host's record has the component on that weapon. */
    hasWeaponComponent(weapon: number | string, component: number | string): boolean;
    /** His heading in degrees: rot.z as his client reports, not brought to 0–360. */
    readonly heading: number;
    /** The rotation of his gameplay camera in radians, as every rotation, as his client reports it with every update (aiming or not). */
    readonly headRot: Vector3;
    /** Health as the server holds it (200 by default). Assigning is clamped to 0..maxHealth: 0 kills the player, a dead player keeps 0 until spawn, and a player who left throws. */
    health: number;
    /** Always empty: the client's join request carries no third hardware id, and playerCreate has no such field. */
    readonly hwid3: string;
    /** Always "0": no client sends a second hardware hash. */
    readonly hwidExHash: string;
    /** A number the player's client computes from its C: volume serial and computer name, as decimal text ("0" for none). The client sends it itself, so a modified client can send any value. */
    readonly hwidHash: string;
    /** The player's network id; after the player leaves, a new player may get the same id. */
    readonly id: number;
    /** While true the server refuses every hit on him; his client is told too. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    invincible: boolean;
    /** The player's IP address as text. */
    readonly ip: string;
    /** True while he free-aims or shoots, as his client reports. */
    readonly isAiming: boolean;
    /** True in stealth movement (GET_PED_STEALTH_MOVEMENT), as his client reports; the same as isStealthy. */
    readonly isCrouching: boolean;
    /** The server's death state: true from his death until player.spawn. */
    readonly isDead: boolean;
    /** True while he gets into a vehicle (IS_PED_GETTING_INTO_A_VEHICLE), as his client reports. */
    readonly isEnteringVehicle: boolean;
    /** Whether his client has the entity now: the old path's by the server's stream set, a native vehicle or NPC by whether its GTA has it. False for an invalid entity. */
    isEntityInStreamRange(entity: Entity | NativeVehicle | NativePed): boolean;
    /** True while his weapon's flashlight is on, as his client reports; the same as flashlightActive. */
    readonly isFlashlightActive: boolean;
    /** True while he is in cover (IS_PED_IN_COVER), as his client reports. */
    readonly isInCover: boolean;
    /** True in melee combat or during a melee action, as his client reports. */
    readonly isInMelee: boolean;
    /** True while his ped is a ragdoll or runs a ragdoll task, as his client reports. */
    readonly isInRagdoll: boolean;
    /** True while he is in any vehicle (IS_PED_IN_ANY_VEHICLE), as his client reports. */
    readonly isInVehicle: boolean;
    /** True while his ped is in water (IS_ENTITY_IN_WATER), as his client reports. */
    readonly isInWater: boolean;
    /** True while he jumps (IS_PED_JUMPING), as his client reports. */
    readonly isJumping: boolean;
    /** True while the client reports an exit animation from a confirmed Vehicle seat. A cancelled exit clears it on the next player state update. Excludes NativeVehicle. */
    readonly isLeavingVehicle: boolean;
    /** True while his ped burns (IS_ENTITY_ON_FIRE), as his client reports. */
    readonly isOnFire: boolean;
    /** True while IS_PED_CLIMBING holds for his ped, as his client reports. */
    readonly isOnLadder: boolean;
    /** True while he stands on a vehicle (IS_PED_ON_VEHICLE), as his client reports. */
    readonly isOnVehicle: boolean;
    /** True in parachute free fall, before the canopy opens, as his client reports. */
    readonly isParachuteFreeFall: boolean;
    /** True while his parachute canopy is open, as his client reports. */
    readonly isParachuteOpen: boolean;
    /** True from the free fall to the landing of a parachute jump (parachute state 0–2), as his client reports. */
    readonly isParachuting: boolean;
    /** True while he performs a melee action (IS_PED_PERFORMING_MELEE_ACTION), as his client reports. */
    readonly isPerformingMeleeAction: boolean;
    /** The client reported that it is ready: playerReady has fired. */
    readonly isReady: boolean;
    /** True while he reloads (IS_PED_RELOADING), as his client reports. */
    readonly isReloading: boolean;
    /** True while he shoots (IS_PED_SHOOTING), as his client reports. */
    readonly isShooting: boolean;
    /** True once his client spawned his ped; despawn clears it. */
    readonly isSpawned: boolean;
    /** True in stealth movement (GET_PED_STEALTH_MOVEMENT), as his client reports; the same as isCrouching. */
    readonly isStealthy: boolean;
    /** Whether his GTA reports super jump on, from his ped's player game state node (CPlayerGameStateDataNode). GTA gives super jump one frame at a time (SET_SUPER_JUMP_THIS_FRAME), so it reads true only while his client's script keeps it on. */
    readonly isSuperJumpEnabled: boolean;
    /** Disconnects the player: the client gets the reason ("KICKED_OUT" without one) and playerDisconnect follows. A reason that is not a string throws a TypeError; so does a player who already left. */
    kick(reason?: string): void;
    /** Always "player". */
    readonly kind: "player";
    /** The body part the last damage hit (-1: none), as the damage events report it. Assigning a whole number from -1 to 255 sets the server's record; the next damage overwrites it. */
    get lastDamagedBodyPart(): number;
    set lastDamagedBodyPart(value: number);
    /** The most armour he can have (100 by default); assigning truncates to 0–65535, and armour above it drops to it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    maxArmour: number;
    /** The most health he can have (200 by default); assigning truncates to 1–65535, and health above it drops to it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    maxHealth: number;
    /** The model hash assigned by the server. Assign a model name or hash. If GTA rejects the model, the client keeps the previous model and the server receives entityModelMissing. This property still returns the assigned hash. */
    get model(): number;
    set model(value: number | string);
    /** His speed in m/s (GET_ENTITY_SPEED), as his client reports. */
    readonly moveSpeed: number;
    /** The name the player's client sent when it connected; it does not change while the player is connected. */
    readonly name: string;
    /** Excludes this player from automatic ownership and may prevent driving. Existing entities migrate if possible. Explicit `setNetOwner` assignments and pinned owners still work. Native entities can stay with this player if no other owner is available. */
    netOwnershipDisabled: boolean;
    /** The acceptance-run id of this server process (VARION_P0_RUN_ID), the same for every player; empty on a server that runs no acceptance profile. */
    readonly p0RunID: string;
    /** The round-trip time of his connection in milliseconds. */
    readonly ping: number;
    /** Plays ambient speech on his ped for him and the players who see him; name and parameter non-empty, under 64 bytes; the dictionary as a hash or a name (hashed), 0 by default. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    playAmbientSpeech(speechName: string, speechParam: string, speechDictHash?: number | string): void;
    /** Plays an animation on his ped for everyone who sees him, a late joiner too: names under 64 bytes, blend speeds 8 and 8 by default, duration -1 or 0 (the task's own length) or 1–3600000 ms; flag 16 (upper body) and 32 (secondary) pick the layer; playbackRate (0–1, 1 by default) and lockX/Y/Z go to TASK_PLAY_ANIM; the server drops bad arguments. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    playAnimation(dict: string, name: string, blendIn?: number, blendOut?: number, duration?: number, flag?: number, playbackRate?: number, lockX?: boolean, lockY?: boolean, lockZ?: boolean): void;
    /** Starts a GTA scenario (under 64 bytes) on his ped, for him and the players who see him; it replaces an animation of playAnimation. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    playScenario(name: string): void;
    /** Where the server last accepted the player. Assigning teleports the player's ped there (SET_ENTITY_COORDS on their client, heading kept; a driver of an old-path vehicle takes it along): a component that is not a finite number throws a TypeError, and a point beyond 100000 m a RangeError, and nothing moves; a player who left throws. The server refuses a point below z = -200 with a line in its log: GTA would lift the ped back to the ground. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** A 32-character hex token the server minted for this authenticated session; a reconnect gets a new one. */
    readonly probeSessionID: string;
    /** Takes every weapon and, unless removeAllAmmo is false, all ammo; fists stay. With false the ammo of each type stays on the server and goes back to the player's GTA, which drops it with the weapons. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeAllWeapons(removeAllAmmo?: boolean): void;
    /** Removes every copy of that decoration. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeDecoration(collection: number | string, overlay: number | string): void;
    /** Sets face feature 0–19 back to 0; false for another index. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeFaceFeature(index: number): boolean;
    /** Requests an exit. For ordinary vehicles the seat is released on confirmation or after 4 s. Native vehicle exits use player synchronization. A passenger in a vehicle controlled by another client may exit without animation. */
    removeFromVehicle(): void;
    /** Sets every head blend id and mix to 0 (setHeadBlendData with zeros); getHeadBlendData then reads those zeros, not null. GTA has no native that takes a head blend away. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeHeadBlendData(): void;
    /** Clears all four head blend palette colours. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeHeadBlendPaletteColor(): void;
    /** Removes the style of head overlay 0–12 (index 255, opacity 0); false for another overlay. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeHeadOverlay(overlayID: number): boolean;
    /** Takes a weapon away, given by name (hashed) or hash; if he held it, he gets fists. An empty name or 0 takes nothing and is logged. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeWeapon(weapon: number | string): void;
    /** Removes a component this host gave the weapon; nothing when the record has no such component. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    removeWeaponComponent(weapon: number | string, component: number | string): void;
    /** No effect and nothing is sent: GTA keeps a player's ped with his own client. Does nothing after he left either. */
    resetNetOwner(disableMigration?: boolean): void;
    /** Radians (heading gives z in degrees). Assigning turns a player on foot to z (x and y are not used) by the correction player.pos uses: the player's client puts the ped where the server last accepted it, or where a pos assigned just before sends it, facing z. A player in a vehicle is not turned (logged). The next spawn faces it, also when set before the spawn. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** Visual height multiplier, 0.1–10. Defaults to 1. Keeps bodyWidth, bodyDepth and bodyShape unchanged. Values outside this range throw RangeError. Clients see this setting when they stream the entity. */
    scale: number;
    /** Seat in Player#vehicle: 1 = driver, 2 = front passenger, 3-4 = rear; 0 outside a vehicle. */
    readonly seat: number;
    /** Whether this player's client gets the other players' names (set by accept, true by default); assigning sends the change. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    sendNames: boolean;
    /** Sets the ammo of an ammo type (an AMMO_* hash or name), shared by every weapon of that type: truncated, clamped to 0–2147483647. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setAmmo(ammoType: number | string, ammo: number): void;
    /** Sets the four flags of that ammo type (the low bits of GTA's ammo info) in this player's game until they disconnect; getAmmoFlags reads them back. Throws for an ammo hash of 0 or a player who left. */
    setAmmoFlags(ammoHash: string | number, infiniteAmmo: boolean, addSmokeOnExplosion: boolean, fuse: boolean, fixedAfterExplosion: boolean): void;
    /** Sets the local client ammo limit. Clamped to 0..65535. Overrides are restored on disconnect. */
    setAmmoMax(ammoHash: string | number, amount: number): void;
    /** Sets the local client ammo limit. Clamped to 0..65535. Overrides are restored on disconnect. */
    setAmmoMax100(ammoHash: string | number, amount: number): void;
    /** Sets the local client ammo limit. Clamped to 0..65535. Overrides are restored on disconnect. */
    setAmmoMax50(ammoHash: string | number, amount: number): void;
    /** Sets GTA's special type of that ammo type (0..6, clamped and truncated) in this player's game until they disconnect; getAmmoSpecialType reads it back. Throws for an ammo hash of 0 or a player who left. */
    setAmmoSpecialType(ammoHash: string | number, specialType: number): void;
    /** Sets height (0.1–10), width, depth and optional shape (0.85–1.15) together. Omitting shape resets it to 1. parts gives single body sections their own shape (0.85–1.15); a section left out follows shape. An out-of-range value throws RangeError before any change. Collision stays unchanged. Clients see the change when they stream this entity. */
    setBodyScale(size: { height: number; width: number; depth: number; shape?: number; parts?: { hips?: number; belly?: number; chest?: number; shoulders?: number; arms?: number; forearms?: number; thighs?: number; calves?: number } }): void;
    /** Sets clothing component 0–11 (drawable and texture integers 0–65534, palette 0–255, 2 by default) for him and the players who see him; returns true. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    setClothes(component: number, drawable: number, texture?: number, palette?: number): boolean;
    /** As setClothes, with the drawable counted inside the named collection (ASCII letters, digits and _, else TypeError; under 128 bytes); returns true. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    setClothesByCollection(component: number, collection: string, drawable: number, texture?: number, palette?: number): boolean;
    /** With named fields day and month both start at 1 and an invalid date or time throws RangeError. Sends a date and time to this player's client only. With positional arguments, day 0–30 and month 0–11 (both from 0: 0 is the 1st, 0 is January), year 1–9999, values truncated; an invalid date is ignored. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setDateTime(day: number, month: number, year: number, hour: number, minute: number, second?: number): void;
    setDateTime(date: WorldDateTime): void;
    /** As setClothes (palette 2 by default), with the drawable counted inside the DLC collection whose hash is dlc (a number, not 0); returns true. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    setDlcClothes(dlc: number, component: number, drawable: number, texture?: number, palette?: number): boolean;
    /** As setProp, with the drawable counted inside the DLC collection whose hash is dlc (a number, not 0); returns true. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    setDlcProp(dlc: number, component: number, drawable: number, texture?: number): boolean;
    /** GTA keeps a freemode ped's eye colour in its head blend data: without setHeadBlendData the ped has none (GTA reads -1). Varion keeps the colour and applies it once a blend is set, and after later blends. Returns true. */
    setEyeColor(eyeColor: number): boolean;
    /** Sets face feature 0–19 to a scale clamped to -1..1 (not a number: 0) for him and the players who see him; false for another index. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setFaceFeature(index: number, scale: number): boolean;
    /** Sets his hair colour for him and the players who see him, truncated and clamped to 0–255; the highlight colour is sent with it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setHairColor(hairColor: number): void;
    /** Sets his hair highlight colour for him and the players who see him, truncated and clamped to 0–255; the hair colour is sent with it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setHairHighlightColor(hairHighlightColor: number): void;
    /** Sets the freemode head blend for him and the players who see him: parent ids truncated (the server keeps them in -1..32767), the three mixes clamped to 0–1. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setHeadBlendData(shapeFirstID: number, shapeSecondID: number, shapeThirdID: number, skinFirstID: number, skinSecondID: number, skinThirdID: number, shapeMix: number, skinMix: number, thirdMix: number): void;
    /** Sets head blend palette colour 0–3 for him and the players who see him, channels truncated and clamped to 0–255; false for another palette id. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setHeadBlendPaletteColor(paletteId: number, red: number, green: number, blue: number): boolean;
    /** Sets head overlay 0–12 (beard, make-up...) to a style index (255 or -1 is none) and opacity 0–1 (1 by default) for him and the players who see him; false for another overlay. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setHeadOverlay(overlayID: number, index: number, opacity?: number): boolean;
    /** Sets the colour type and colours of head overlay 0–12 for him and the players who see him, truncated (the server keeps them in 0–255); false for another overlay. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setHeadOverlayColor(overlayID: number, colorType: number, colorIndex: number, secondColorIndex?: number): boolean;
    /** Warps into the seat (1 = driver). A Vehicle: at once; throws for an invalid vehicle or a seat outside 1..32. A NativeVehicle: SET_PED_INTO_VEHICLE on the player's own client: the RPC native goes to the ped's owner (seats 1..17); the outcome is what its GTA made of it, "not-found" while a car the server made has no owner yet. */
    setIntoVehicle(vehicle: Vehicle, seat?: number): void;
    setIntoVehicle(vehicle: NativeVehicle, seat?: number): Promise<NativeVehicleCommandOutcome>;
    /** Waits for a native vehicle to stream to this player and confirms the requested seat. Defaults to 3000 ms. */
    setIntoVehicleWhenReady(vehicle: NativeVehicle, seat?: number, timeoutMs?: number): Promise<NativeVehicleCommandOutcome | "timeout" | "player-left" | "dimension-changed" | "resource-stopped">;
    /** Data only this player's client gets (getLocalMeta there); localMetaChange fires here on a change. Key 1–1024 UTF-8 bytes, value up to 512 KiB as JSON; throws for a value that cannot be sent and for a player who left; before playerReady it waits and is sent then, in call order. */
    setLocalMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerLocalMeta, K>): void;
    setLocalMeta(values: CustomMetaValues<ICustomPlayerLocalMeta>): void;
    /** This host's own data on the player: no client sees it; metaChange fires on a change (not for the same value). A copy is stored and a copy read back: arrays and plain objects are copied, a Vector3 or RGBA made anew, an entity or function the same object. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomPlayerMeta>): void;
    /** No effect and nothing is sent: GTA keeps a player's ped with his own client, and the server gives only vehicles, peds and objects to an owner. Throws for a player who left and a TypeError for an invalid player argument. */
    setNetOwner(player: Player, disableMigration?: boolean): void;
    /** Sets the cabinet role (32 bytes), key (64 bytes) and up to eight console actions when `panelAgent` is enabled. Commands stay on the server. Call again after changes. Control characters or oversized text throw. */
    setPanelInfo(info: { role?: string; key?: string; actions?: Array<{ id: string; label: string; command: string }> }): void;
    /** Sets prop slot 0–9 (hat, glasses...) to a drawable and texture, integers 0–65534, for him and the players who see him; returns true. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    setProp(component: number, drawable: number, texture?: number): boolean;
    /** As setProp, with the drawable counted inside the named collection (ASCII letters, digits and _, else TypeError; under 128 bytes); attach true by default. Throws RangeError for a value out of range and Error for a player who left; before playerReady it waits and is sent then, in call order. */
    setPropByCollection(component: number, collection: string, drawable: number, texture?: number, attach?: boolean): boolean;
    /** The player and clients streaming the player receive the value. Fires `streamSyncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB; a player’s synced and stream-synced data hold up to 4 MiB together, and the server logs and skips a value past that. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `player.valid` before writing. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomPlayerStreamSyncedMeta>): void;
    /** Another name for setStreamSyncedMeta. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomPlayerStreamSyncedMeta>): void;
    /** Sends the value to all connected clients. Fires `syncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB; a player’s synced and stream-synced data hold up to 4 MiB together, and the server logs and skips a value past that. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `player.valid` before writing. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomPlayerSyncedMeta>): void;
    /** Another name for setSyncedMeta. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomPlayerSyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomPlayerSyncedMeta>): void;
    /** Sets the ammo of the weapon's ammo type, shared by every weapon of that type: truncated, clamped to 0–2147483647; nothing for a weapon he lacks. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setWeaponAmmo(weapon: number | string, ammo: number): void;
    /** Sets the tint of a weapon he has, truncated and clamped to 0–255; nothing for a weapon he lacks. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setWeaponTintIndex(weapon: number | string, tintIndex: number): void;
    /** Sends a WeatherType (0–14; another value is ignored) to this player's client only; the server's world weather stays. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    setWeather(weatherType: number): void;
    /** Always empty: the client's join request carries no Social Club name, so the server has none to give. */
    readonly socialClubName: string;
    /** Always "0": the server gives the host no Social Club id. */
    readonly socialID: string;
    /** Puts the player into the world at this point, alive, with full health and no armour, also after a death. The forms are (pos, delay in ms), (x, y, z, delay in ms) and (model, pos), told apart by their arguments' types. There is no heading argument: the player faces player.rot when the spawn runs (set it before the spawn). A bad position, delay or model, or a third argument after pos, throws and sends nothing. */
    spawn(pos: Vector3Like, delay?: number): void;
    spawn(x: number, y: number, z: number, delay?: number): void;
    spawn(model: number | string, pos: Vector3Like): void;
    /** While he strafes, his velocity along his right side in m/s, clamped to -10..10; 0 otherwise, as his client reports. */
    readonly strafeSpeed: number;
    /** False takes the player away from every other client: they stream him out, he leaves his vehicle seat and loses what he owns; true shows him again. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    streamed: boolean;
    /** The entities his client has now (the old path's by the server's stream set, native ones by their delivery), each with its distance from him in whole metres (cut); a new array on each read. */
    readonly streamedEntities: { entity: Player | Vehicle | Ped | Object | VirtualEntity | NativeVehicle | NativePed; distance: number }[];
    /** Metres within which others see him, in place of the server's (0: the server's); assigning truncates and clamps to 0–20000. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    streamingDistance: number;
    /** The client's sync counter of his last state the server took: +1 per sync, not a time. */
    readonly timestamp: number;
    /** BaseObjectType.Player (0). */
    readonly type: number;
    /** False once the player left (after playerDisconnect) or another connection took their id; once it is gone every member but valid and id throws "Invalid base object"; while the host waits for the removal, calls that change the player throw. The stand-in the host makes for a player it does not hold, such as an event's argument for one who left, reads false too. */
    readonly valid: boolean;
    /** The vehicle by the server's record of the last confirmed entry (playerEnteredVehicle); a native vehicle by its occupants, as its driver and passengers read them. */
    readonly vehicle: Vehicle | NativeVehicle | null;
    /** His velocity in m/s (GET_ENTITY_VELOCITY), as his client reports. */
    readonly velocity: Vector3;
    /** Whether his ped is visible (true by default) for him and the players who see him; assigning sends it. Throws for a player who left; before playerReady it waits and is sent then, in call order. */
    visible: boolean;
    /** This host's record of his weapons (given by giveWeapon or reported in his hands): ammo of its ammo type, -1 for a melee weapon or infinite ammo. A new array of copies on each read. */
    readonly weapons: IWeapon[];
    /** The id of the player's world inside the admission, a uint64 as decimal text; player calls carry it and the server refuses those of another world. */
    readonly worldEpoch: string;
}

export class PointBlip {
    /** Creates a point blip at coordinates or on an entity in dimension 0. With `global = false` only players added by `addTarget` see it. A native vehicle or ped needs a positive `netId`. Invalid entities and `VirtualEntity` throw `TypeError`. */
    constructor(x: number, y: number, z: number, global?: boolean);
    constructor(pos: Vector3Like, global?: boolean);
    constructor(entity: Player | Vehicle | Ped | Object | NativeVehicle | NativePed, global?: boolean);
    /** Every valid point blip of every resource, attached ones included; a new array on each read. A blip whose kind blipType changes moves to that class's list. */
    static readonly all: PointBlip[];
    /** How many valid point blips there are now. */
    static readonly count: number;
    /** The valid point blip with that id; null for none or for a blip of another kind. */
    static getByID(id: number): PointBlip | null;
    /** Adds a player to its targets (they get it while isGlobal is false) and re-sends the blip; nothing happens for one already there. Throws a TypeError for a player who is not connected. */
    addTarget(player: Player): void;
    /** Opacity 0..255, 255 by default; truncated to an integer, and clients clamp it to 0..255. After fade it reads the opacity faded to. */
    alpha: number;
    /** SET_BLIP_AS_MISSION_CREATOR_BLIP; false by default. */
    asMissionCreator: boolean;
    /** Clients with the entity follow it. Other clients see the attachment position. Set `null` to detach. Once the entity is gone, this reads `null`. A native vehicle or ped needs a positive `netId`. Invalid entities and `VirtualEntity` throw `TypeError`. */
    attachedTo: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | null;
    /** An attached point reflects its target type. Set Destination to detach it or Radius or Area to convert it in place (default size 100 m). Other changes throw `RangeError`. Area uses width and height, while point and radius use scale. */
    blipType: number;
    /** SET_BLIP_BRIGHT; false by default. */
    bright: boolean;
    /** SET_BLIP_CATEGORY, 0 by default. Truncated to an integer. */
    category: number;
    /** Colour index, as BlipColor; 0 by default. The cone (showCone) uses it too, and so does the route while routeColor is black. Truncated to an integer. */
    color: number;
    /** SHOW_CREW_INDICATOR_ON_BLIP; false by default. */
    crewIndicatorVisible: boolean;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Clients show it to players whose dimension sees it: in this dimension, 0 by default; in every one at -2147483648; and at 0 also to players in a negative dimension. The blip still reaches its players in other dimensions, hidden. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** Display mode (SET_BLIP_DISPLAY), 4 by default; clients use 0 while visible is false. Truncated to an integer. */
    display: number;
    /** Fades it on clients to opacity 0..255 (truncated and clamped) over duration milliseconds (SET_BLIP_FADE); a negative duration is 0. The fade runs once: alpha then reads that opacity, and a later change shows the blip at it (a change during the fade ends it there). */
    fade(opacity: number, duration: number): void;
    /** SET_BLIP_FLASHES; false by default. */
    flashes: boolean;
    /** SET_BLIP_FLASHES_ALTERNATE; false by default. */
    flashesAlternate: boolean;
    /** SET_BLIP_FLASH_INTERVAL in milliseconds, 0 by default. Truncated to an integer. */
    flashInterval: number;
    /** SET_BLIP_FLASH_TIMER in milliseconds, 0 by default. Truncated to an integer. */
    flashTimer: number;
    /** SHOW_FRIEND_INDICATOR_ON_BLIP; false by default. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** GXT label of the name (SET_BLIP_NAME_FROM_TEXT_FILE), used while name is empty; '' by default. Assigning converts to text, null gives ''. */
    gxtName: string;
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees, 0 by default; NaN is 0. */
    heading: number;
    /** SHOW_HEADING_INDICATOR_ON_BLIP; false by default. */
    headingIndicatorVisible: boolean;
    /** Not used by a point blip: kept to read only, undefined until given, and assigning sends nothing; it becomes the area's height when blipType makes the blip an area. */
    get height(): number | undefined;
    set height(value: number);
    /** SET_BLIP_HIGH_DETAIL; false by default. */
    highDetail: boolean;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Whether attachedTo names an entity: false once that entity is gone. */
    readonly isAttached: boolean;
    /** SET_BLIP_AS_FRIENDLY; false by default. */
    isFriendly: boolean;
    /** True (the default): every player gets it; false: only its targets. Assigning re-sends it, and players who no longer get it lose it. */
    isGlobal: boolean;
    /** Always "blip". */
    readonly kind: "blip";
    /** Name shown for it on the map; undefined until set. It wins over gxtName. Assigning converts to text, null or '' clears it; quotes, backslashes and line breaks reach the clients as they are. */
    get name(): string | undefined;
    set name(value: string);
    /** Number shown on it (SHOW_NUMBER_ON_BLIP), at most 99; a negative one hides it, -1 by default. Truncated to an integer. */
    number: number;
    /** SHOW_OUTLINE_INDICATOR_ON_BLIP; false by default. */
    outlineIndicatorVisible: boolean;
    /** Where it is (for an attached point blip, where its entity was when attached, and once that entity is gone where it was last seen). Assigning moves it for every player who gets the blip; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, 0 by default. Truncated to an integer. */
    priority: number;
    /** PULSE_BLIP each time a client creates the blip: when it arrives and after every change to it; false by default. */
    pulse: boolean;
    /** Not used by a point blip: kept to read only, undefined until given, and assigning sends nothing; it becomes the radius when blipType makes the blip a radius blip. */
    get radius(): number | undefined;
    set radius(value: number);
    /** Removes a player from its targets and re-sends the blip; anything not among them is ignored. A player who leaves is removed from every blip. */
    removeTarget(player: Player): void;
    /** GPS route to it (SET_BLIP_ROUTE); false by default. */
    route: boolean;
    /** Colour of its route: clients take the HUD colour nearest to r, g, b (black, the default: the blip's colour; alpha is not used). Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get routeColor(): RGBA;
    set routeColor(value: RGBALike | number);
    /** SET_BLIP_SCALE, 1 by default; NaN is 0. Assigning sets size too (clients apply SET_BLIP_SCALE_2D after it), so the blip is drawn at the new scale. */
    scale: number;
    /** SET_BLIP_SECONDARY_COLOUR with r, g, b (alpha is not used); black by default. Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get secondaryColor(): RGBA;
    set secondaryColor(value: RGBALike | number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta>): void;
    /** Sends each key to blip recipients, including later viewers. Hidden blips receive pending data when shown. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Short-range blip (SET_BLIP_AS_SHORT_RANGE); false by default. */
    shortRange: boolean;
    /** A cone in the blip's colour (SET_BLIP_SHOW_CONE); false by default. */
    showCone: boolean;
    /** Drawn small at the edge of the minimap (SET_BLIP_AS_MINIMAL_ON_EDGE); false by default. */
    shrinked: boolean;
    /** SET_BLIP_SCALE_2D, which clients apply last; scale sets it on both axes. Assigning takes { x, y } (its own scale on each axis); a missing or non-numeric component is 0. */
    get size(): Vector2;
    set size(value: { x: number; y: number });
    /** Icon, as BlipSprite; 1 by default. Truncated to an integer. */
    sprite: number;
    /** The connected players among its targets: while isGlobal is false only they get it. A new array on each read. */
    readonly targets: Player[];
    /** A tick on the blip (SHOW_TICK_ON_BLIP); false by default. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4); the GTA blip type is blipType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
    /** False hides it on clients (SET_BLIP_DISPLAY 0) without removing it; true by default. */
    visible: boolean;
    /** Not used by a point blip: kept to read only, undefined until given, and assigning sends nothing; it becomes the area's width when blipType makes the blip an area. */
    get width(): number | undefined;
    set width(value: number);
}

export class Quaternion {
    /** Creates a quaternion from four numbers, an array, an object with x, y, z, w, or one number for all four; a missing or non-numeric component is 0. `new Quaternion()` is 0, 0, 0, 0, not the identity rotation. */
    constructor(x: number, y: number, z?: number, w?: number);
    constructor(value?: number);
    constructor(xyzw: number[]);
    constructor(q: { x: number; y: number; z: number; w: number });
    static fromArray(values: number[]): Quaternion;
    /** (1, 1, 1, 1): every component 1, as Vector3.one, not the identity rotation (0, 0, 0, 1). A new Quaternion on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly one: Quaternion;
    /** (0, 0, 0, 0) as a new Quaternion on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly zero: Quaternion;
    /** [x, y, z, w] as a new array. */
    toArray(): [number, number, number, number];
    /** A new Quaternion with every component rounded to precision decimals (4 by default; outside 0–100 throws RangeError). */
    toFixed(precision?: number): Quaternion;
    /** Text such as "Quaternion{ x: 0, y: 0, z: 0, w: 1 }". */
    toString(): string;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    w: number;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    x: number;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    y: number;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    z: number;
}

export class RGBA {
    /** Creates a colour from numbers, an array [r, g, b, a] or an object with r, g, b, a. Each channel is rounded and clamped to 0–255; a missing or non-finite channel is 0, and alpha 255. */
    constructor(r?: number, g?: number, b?: number, a?: number);
    constructor(rgba: number[]);
    constructor(color: RGBALike);
    /** (0, 0, 0, 255) as a new RGBA on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly black: RGBA;
    /** (0, 0, 255, 255) as a new RGBA on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly blue: RGBA;
    /** (0, 0, 0, 0) as a new RGBA on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly clear: RGBA;
    /** Unpacks the red, green, blue and alpha bytes of a 32-bit 0xRRGGBBAA colour. */
    static fromInt(value: number): RGBA;
    /** (0, 255, 0, 255) as a new RGBA on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly green: RGBA;
    /** (255, 0, 0, 255) as a new RGBA on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly red: RGBA;
    /** (255, 255, 255, 255) as a new RGBA on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly white: RGBA;
    /** Alpha (255 by default): the constructor rounds it and clamps it to 0–255 (not a finite number: 0, alpha 255); assigning stores the value as given. */
    a: number;
    /** Blue: the constructor rounds it and clamps it to 0–255 (not a finite number: 0, alpha 255); assigning stores the value as given. */
    b: number;
    /** Green: the constructor rounds it and clamps it to 0–255 (not a finite number: 0, alpha 255); assigning stores the value as given. */
    g: number;
    /** Red: the constructor rounds it and clamps it to 0–255 (not a finite number: 0, alpha 255); assigning stores the value as given. */
    r: number;
    /** A new RGBA with the channels moved: its r holds alpha, g red, b green, a blue. */
    toARGB(): RGBA;
    /** [r, g, b, a] as a new array. */
    toArray(): [number, number, number, number];
    /** A new RGBA with red and blue swapped: its r holds blue, its b red. */
    toBGRA(): RGBA;
    /** The colour packed as a signed 32-bit integer 0xRRGGBBAA, with red in the high byte and alpha in the low byte. */
    toInt(): number;
    /** Text such as "RGBA{ r: 255, g: 0, b: 0, a: 255 }". */
    toString(): string;
}

export const RadioStation: {
    readonly "0": "LosSantosRockRadio";
    readonly "1": "NonStopPopFm";
    readonly "10": "TheBlueArk";
    readonly "11": "WorldWideFm";
    readonly "12": "FlyloFm";
    readonly "13": "TheLowdown";
    readonly "14": "RadioMirrorPark";
    readonly "15": "Space";
    readonly "16": "VinewoodBoulevardRadio";
    readonly "17": "SelfRadio";
    readonly "18": "TheLab";
    readonly "2": "RadioLosSantos";
    readonly "255": "RadioOff";
    readonly "3": "ChannelX";
    readonly "4": "WestCoastTalkRadio";
    readonly "5": "RebelRadio";
    readonly "6": "SoulwaxFm";
    readonly "7": "EastLosFm";
    readonly "8": "WestCoastClassics";
    readonly "9": "BlaineCountyRadio";
    readonly BlaineCountyRadio: 9;
    readonly ChannelX: 3;
    readonly EastLosFm: 7;
    readonly FlyloFm: 12;
    readonly LosSantosRockRadio: 0;
    readonly NonStopPopFm: 1;
    readonly RadioLosSantos: 2;
    readonly RadioMirrorPark: 14;
    readonly RadioOff: 255;
    readonly RebelRadio: 5;
    readonly SelfRadio: 17;
    readonly SoulwaxFm: 6;
    readonly Space: 15;
    readonly TheBlueArk: 10;
    readonly TheLab: 18;
    readonly TheLowdown: 13;
    readonly VinewoodBoulevardRadio: 16;
    readonly WestCoastClassics: 8;
    readonly WestCoastTalkRadio: 4;
    readonly WorldWideFm: 11;
};

export class RadiusBlip {
    /** Creates a radius blip, a circle of `radius` metres around x, y, z, in dimension 0. Every player there sees it; with `global` false (default true) only the players added with `addTarget` do. */
    constructor(x: number, y: number, z: number, radius: number, global?: boolean);
    /** Every valid radius blip of every resource; a new array on each read. A blip whose kind blipType changes moves to that class's list. */
    static readonly all: RadiusBlip[];
    /** How many valid radius blips there are now. */
    static readonly count: number;
    /** The valid radius blip with that id; null for none or for a blip of another kind. */
    static getByID(id: number): RadiusBlip | null;
    /** Adds a player to its targets (they get it while isGlobal is false) and re-sends the blip; nothing happens for one already there. Throws a TypeError for a player who is not connected. */
    addTarget(player: Player): void;
    /** Opacity 0..255, 255 by default; truncated to an integer, and clients clamp it to 0..255. After fade it reads the opacity faded to. */
    alpha: number;
    /** SET_BLIP_AS_MISSION_CREATOR_BLIP; false by default. */
    asMissionCreator: boolean;
    /** Copies the entity’s current position once. Moving the entity later leaves this blip in place. Set `null` to detach. A native vehicle or ped needs a positive `netId`. Invalid entities and `VirtualEntity` throw `TypeError`. */
    attachedTo: Player | Vehicle | Ped | Object | NativeVehicle | NativePed | null;
    /** BlipType.Radius (7). Assigning Destination (4) makes it a point blip (detached, radius 0) and Area (11) an area (100 m where it has no width or height); the object becomes a PointBlip or AreaBlip. Any other type throws a RangeError. Its size follows the new kind: scale for a point or radius blip, width and height for an area. */
    blipType: number;
    /** SET_BLIP_BRIGHT; false by default. */
    bright: boolean;
    /** SET_BLIP_CATEGORY, 0 by default. Truncated to an integer. */
    category: number;
    /** Colour index, as BlipColor; 0 by default. The cone (showCone) uses it too, and so does the route while routeColor is black. Truncated to an integer. */
    color: number;
    /** SHOW_CREW_INDICATOR_ON_BLIP; false by default. */
    crewIndicatorVisible: boolean;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Clients show it to players whose dimension sees it: in this dimension, 0 by default; in every one at -2147483648; and at 0 also to players in a negative dimension. The blip still reaches its players in other dimensions, hidden. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** Display mode (SET_BLIP_DISPLAY), 4 by default; clients use 0 while visible is false. Truncated to an integer. */
    display: number;
    /** Fades it on clients to opacity 0..255 (truncated and clamped) over duration milliseconds (SET_BLIP_FADE); a negative duration is 0. The fade runs once: alpha then reads that opacity, and a later change shows the blip at it (a change during the fade ends it there). */
    fade(opacity: number, duration: number): void;
    /** SET_BLIP_FLASHES; false by default. */
    flashes: boolean;
    /** SET_BLIP_FLASHES_ALTERNATE; false by default. */
    flashesAlternate: boolean;
    /** SET_BLIP_FLASH_INTERVAL in milliseconds, 0 by default. Truncated to an integer. */
    flashInterval: number;
    /** SET_BLIP_FLASH_TIMER in milliseconds, 0 by default. Truncated to an integer. */
    flashTimer: number;
    /** SHOW_FRIEND_INDICATOR_ON_BLIP; false by default. */
    friendIndicatorVisible: boolean;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBlipMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** GXT label of the name (SET_BLIP_NAME_FROM_TEXT_FILE), used while name is empty; '' by default. Assigning converts to text, null gives ''. */
    gxtName: string;
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Rotation of the icon in degrees, 0 by default; NaN is 0. */
    heading: number;
    /** SHOW_HEADING_INDICATOR_ON_BLIP; false by default. */
    headingIndicatorVisible: boolean;
    /** Not used by a radius blip: kept to read only, undefined until given, and assigning sends nothing; it becomes the area's height when blipType makes the blip an area. */
    get height(): number | undefined;
    set height(value: number);
    /** SET_BLIP_HIGH_DETAIL; false by default. */
    highDetail: boolean;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Whether attachedTo names an entity: false once that entity is gone. Clients do not attach a radius blip. */
    readonly isAttached: boolean;
    /** SET_BLIP_AS_FRIENDLY; false by default. */
    isFriendly: boolean;
    /** True (the default): every player gets it; false: only its targets. Assigning re-sends it, and players who no longer get it lose it. */
    isGlobal: boolean;
    /** Always "blip". */
    readonly kind: "blip";
    /** Name shown for it on the map; undefined until set. It wins over gxtName. Assigning converts to text, null or '' clears it; quotes, backslashes and line breaks reach the clients as they are. */
    get name(): string | undefined;
    set name(value: string);
    /** Number shown on it (SHOW_NUMBER_ON_BLIP), at most 99; a negative one hides it, -1 by default. Truncated to an integer. */
    number: number;
    /** SHOW_OUTLINE_INDICATOR_ON_BLIP; false by default. */
    outlineIndicatorVisible: boolean;
    /** Centre of the circle. Assigning moves it for every player who gets the blip; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** SET_BLIP_PRIORITY, 0 by default. Truncated to an integer. */
    priority: number;
    /** PULSE_BLIP each time a client creates the blip: when it arrives and after every change to it; false by default. */
    pulse: boolean;
    /** Radius of the circle in metres (ADD_BLIP_FOR_RADIUS); clients use 50 when none was given at creation (it reads undefined then). Assigning re-creates the blip on clients; NaN is 0. */
    get radius(): number | undefined;
    set radius(value: number);
    /** Removes a player from its targets and re-sends the blip; anything not among them is ignored. A player who leaves is removed from every blip. */
    removeTarget(player: Player): void;
    /** GPS route to it (SET_BLIP_ROUTE); false by default. */
    route: boolean;
    /** Colour of its route: clients take the HUD colour nearest to r, g, b (black, the default: the blip's colour; alpha is not used). Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get routeColor(): RGBA;
    set routeColor(value: RGBALike | number);
    /** SET_BLIP_SCALE; NaN is 0. 1, the default, draws the blip at its radius; any other value is the radius it is drawn at, in metres. Assigning sets size too (clients apply SET_BLIP_SCALE_2D after it). */
    scale: number;
    /** SET_BLIP_SECONDARY_COLOUR with r, g, b (alpha is not used); black by default. Assigning takes an RGBA or a number 0xRRGGBB; components are clamped to 0..255. */
    get secondaryColor(): RGBA;
    set secondaryColor(value: RGBALike | number);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBlipMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBlipMeta>): void;
    /** Sends each key to blip recipients, including later viewers. Hidden blips receive pending data when shown. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Short-range blip (SET_BLIP_AS_SHORT_RANGE); false by default. */
    shortRange: boolean;
    /** A cone in the blip's colour (SET_BLIP_SHOW_CONE); false by default. */
    showCone: boolean;
    /** Drawn small at the edge of the minimap (SET_BLIP_AS_MINIMAL_ON_EDGE); false by default. */
    shrinked: boolean;
    /** SET_BLIP_SCALE_2D, which clients apply last; scale sets it on both axes. Assigning takes { x, y } (its own scale on each axis); a missing or non-numeric component is 0. */
    get size(): Vector2;
    set size(value: { x: number; y: number });
    /** Icon, as BlipSprite; 1 by default. Truncated to an integer. */
    sprite: number;
    /** The connected players among its targets: while isGlobal is false only they get it. A new array on each read. */
    readonly targets: Player[];
    /** A tick on the blip (SHOW_TICK_ON_BLIP); false by default. */
    tickVisible: boolean;
    /** BaseObjectType.Blip (4); the GTA blip type is blipType. */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
    /** False hides it on clients (SET_BLIP_DISPLAY 0) without removing it; true by default. */
    visible: boolean;
    /** Not used by a radius blip: kept to read only, undefined until given, and assigning sends nothing; it becomes the area's width when blipType makes the blip an area. */
    get width(): number | undefined;
    set width(value: number);
}

export class Resource {
    private constructor();
    /** A new array of all known resources, including stopped ones. Repeated reads reuse the same objects until the resource instance changes. */
    static readonly all: Resource[];
    /** The resource whose code is running, as the same handle while the resource stays loaded; null outside a resource's code. */
    static readonly current: Resource;
    /** Looks up a resource by name. Repeated calls return the same object for the same instance. Read it again after a restart. Returns `null` for an unknown name. */
    static get(resourceName: string): Resource | null;
    /** The same as Resource.get. */
    static getByName(resourceName: string): Resource | null;
    /** Each read returns a copy of `[config]` from `resource.toml`. Editing the copy leaves the settings unchanged. */
    readonly config: Record<string, any>;
    /** Current list of resources that depend on this one. */
    readonly dependants: string[];
    /** Current names of the resources listed as dependencies in `resource.toml`. */
    readonly dependencies: string[];
    /** What the resource's main file exports (module.exports), read when asked; an empty object while it is not running. */
    readonly exports: Record<string, any>;
    /** The same as started: whether it is running now, read when asked. */
    readonly isStarted: boolean;
    /** Its main file as resource.toml names it, relative to the resource (main.js, not a full path). */
    readonly main: string;
    /** The resource's name. */
    readonly name: string;
    /** optional-permissions from its [config] table as Permission numbers, as requiredPermissions; [] without one. Informational only: neither the server nor the client asks a player for these or checks them. */
    readonly optionalPermissions: number[];
    /** Absolute path to the resource directory. Read-only. */
    readonly path: string;
    /** required-permissions from its [config] table as Permission numbers: 'Screen Capture' 1, 'WebRTC' 2, 'Clipboard Access' 3, 'Extended Voice API' 4, any other name 0; [] without one. Informational only: neither the server nor the client asks a player for these or checks them; a client script asks with requestPermission. */
    readonly requiredPermissions: number[];
    /** Whether it is running now, read when asked: an object taken during its load reads true once it has started. */
    readonly started: boolean;
    /** Its type as resource.toml gives it ("js" by default). */
    readonly type: string;
    /** True while this instance is loaded. A stopped or replaced instance is invalid. Look up the current one with `Resource.get(name)`. */
    readonly valid: boolean;
}

export const Seat: {
    readonly "1": "Driver";
    readonly Driver: 1;
};

export const SortOrderEnum: {
    readonly Ascending: 1;
    readonly Descending: 2;
    readonly NoSorting: 0;
};

export class TextLabel {
    /** Creates a text label: `new TextLabel(options)` is `varion.createTextLabel(options)` (`text`, `pos`, `scale`, `font`, `color`, `outline`, `dimension`), and both make a `TextLabel`. A non-object argument throws a `TypeError`. Players see it by its dimension (0 by default), as every world object. */
    constructor(options?: TextLabelOptions);
    /** Every valid text label of every resource, from new TextLabel and createTextLabel alike; a new array on each read. */
    static readonly all: TextLabel[];
    /** How many text labels TextLabel.all holds now. */
    static readonly count: number;
    /** The valid text label with that id; null for none. */
    static getByID(id: number): TextLabel | null;
    /** Text colour, white (255, 255, 255, 255) by default. Assigning takes { r, g, b, a }; each component is rounded and kept to 0..255, as clients take it, and a missing alpha is 255. */
    get color(): RGBA;
    set color(value: RGBALike);
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key here and on the clients that have it: true, and syncedMetaChange fires with the value undefined; false when it was not there. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Clients draw it for players whose dimension sees it, as every world object: in this dimension, 0 by default; in every one at -2147483648 (isGlobal); and at 0 also for players in a negative dimension. Assigning truncates to an integer (NaN is 0). */
    dimension: number;
    /** GTA font index, 0 by default; truncated to an integer. */
    font: number;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script gave it; undefined for none. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Read-only ID from a shared counter for blips, markers, checkpoints, colshapes and text labels. */
    readonly id: number;
    /** Whether it is in every dimension (-2147483648), where every player sees it. Assigning true sets that dimension, false sets dimension 0. */
    isGlobal: boolean;
    /** Always "textlabel". */
    readonly kind: "textlabel";
    /** Draws an outline around the text; false by default. */
    outline: boolean;
    /** Where the text is drawn: clients draw it whenever that point is on their screen, with no distance or line-of-sight check. Assigning moves it; a non-finite component becomes 0. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Text size: clients draw it at 0.35 × scale, kept within 0.1..2.0; 1 by default. The size does not change with distance. */
    scale: number;
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta>): void;
    /** Sends each key to all players, including late joiners. Fires `syncedMetaChange`. Keys require 1–1024 UTF-8 bytes and JSON values up to 512 KiB. Invalid sizes throw `RangeError`, unsupported values `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** The text drawn at pos; an empty or missing value becomes ' '. Quotes, backslashes and line breaks reach the clients as they are. */
    text: string;
    /** BaseObjectType.TextLabel (23). */
    readonly type: number;
    /** True until `destroy()` or the resource that created the object stops. */
    readonly valid: boolean;
}

export const Timers: {
    /** A new array of active handles created with `varion.Timers` in this resource. Numeric timers from `varion.setTimeout` and similar functions are excluded. */
    readonly all: VarionTimer[];
    everyTick<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, ...args: A): VarionTimer;
    /** Finds a live `varion.Timers` handle in this resource. Returns `null` for other IDs, including those from `varion.setTimeout`. Cancel a handle with `handle.destroy()` or a numeric timeout with `varion.clearTimeout(id)`. */
    getByID(id: number): VarionTimer | null;
    /** Checks a handle or its ID against the active `varion.Timers` handles in this resource. */
    isValid(timer: VarionTimer | number): boolean;
    nextTick<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, ...args: A): VarionTimer;
    setInterval<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, delay: number, ...args: A): VarionTimer;
    setTimeout<A extends unknown[]>(callback: (this: VarionTimer, ...args: A) => void, delay: number, ...args: A): VarionTimer;
};

export const Utils: {
    /** Throws Error(message), or Error("Assertion failed"), when the value is falsy. */
    assert(assertion: unknown, message?: string): asserts assertion;
    readonly ConsoleCommand: typeof UtilsConsoleCommand;
    readonly EveryTick: typeof UtilsEveryTick;
    /** The player nearest to pos (0, 0, 0 when missing) within range metres (0 or missing: any distance), in any dimension; null for none. */
    getClosestPlayer(options?: { pos?: Vector3Like; range?: number }): Player | null;
    /** The vehicle (either path) nearest to pos (0, 0, 0 when missing) within range metres (0 or missing: any distance), in any dimension; null for none. */
    getClosestVehicle(options?: { pos?: Vector3Like; range?: number }): Vehicle | NativeVehicle | null;
    /** A readable text of any value: Node's util.inspect. */
    inspect(value: unknown, options?: IInspectOptions): string;
    readonly Interval: typeof UtilsInterval;
    readonly NextTick: typeof UtilsNextTick;
    readonly Timeout: typeof UtilsTimeout;
    readonly Timer: typeof UtilsTimer;
    /** Resolves after the milliseconds (negative or not a number: 0). */
    wait(milliseconds: number): Promise<void>;
    /** Checks the condition now and every 10 ms; resolves once it returns a truthy value, rejects with Error("waitFor timed out") after timeout ms (2000 by default) or with what it throws. A non-function rejects with TypeError. */
    waitFor(condition: () => unknown, timeout?: number): Promise<void>;
};

/** Runtime path: `varion.Utils.ConsoleCommand` */
export class UtilsConsoleCommand {
    /** Registers a server console command: `callback` gets the words after the name as strings. The name is trimmed and compared in lower case; an empty name or a callback that is not a function throws a `TypeError`. */
    constructor(name: string, callback: (...args: string[]) => void);
    /** Stops answering the command; calling it again does nothing. */
    destroy(): void;
    /** The command name, trimmed and in lower case; assigning another lower-case name makes it answer that one. */
    name: string;
}

/** Runtime path: `varion.Utils.EveryTick` */
export class UtilsEveryTick {
    constructor(callback: () => void);
    /** Stops the calls every 16 ms; later calls do nothing. */
    destroy(): void;
    /** The timer ID, from the same sequence as varion.setTimeout and the other timers. Pass it to clearTimer. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.Interval` */
export class UtilsInterval {
    constructor(callback: () => void, milliseconds: number);
    /** Stops the repeated calls; later calls do nothing. */
    destroy(): void;
    /** The timer ID, from the same sequence as varion.setTimeout and the other timers. Pass it to clearTimer or clearInterval. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.NextTick` */
export class UtilsNextTick {
    constructor(callback: () => void);
    /** Cancels the call if it has not run yet; later calls do nothing. */
    destroy(): void;
    /** The timer ID, from the same sequence as varion.setTimeout and the other timers. Pass it to clearTimer. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.Timeout` */
export class UtilsTimeout {
    constructor(callback: () => void, milliseconds: number);
    /** Cancels the call if it has not run yet; later calls do nothing. */
    destroy(): void;
    /** The timer ID, from the same sequence as varion.setTimeout and the other timers. Pass it to clearTimer or clearTimeout. */
    readonly id: number;
}

/** Runtime path: `varion.Utils.Timer` */
export class UtilsTimer {
    /** Starts a timer that calls `callback` every `milliseconds` ms, or once when `once` is true; `destroy()` or the resource stopping ends it. A callback that is not a function throws a `TypeError`. */
    constructor(callback: () => void, milliseconds: number, once?: boolean);
    /** Stops the timer; calling it again does nothing. */
    destroy(): void;
    /** The timer ID, from the same sequence as varion.setTimeout and the other timers. Pass it to clearTimer. */
    readonly id: number;
}

export class Vector2 {
    /** Creates a 2D vector from two numbers, an array, an object with x, y, or one number for both; a missing or non-numeric component is 0, so `new Vector2()` is 0, 0. */
    constructor(x: number, y: number);
    constructor(value?: number);
    constructor(xy: number[]);
    constructor(v: { x: number; y: number });
    /** (0, -1) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly down: Vector2;
    /** Creates a vector from coordinates in `x, y` order. */
    static fromArray(values: readonly number[]): Vector2;
    /** Creates a vector from the fields `x, y`. */
    static fromObject(value: { x: number; y: number }): Vector2;
    /** (-1, 0) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly left: Vector2;
    /** (-Infinity on both axes) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly negativeInfinity: Vector2;
    /** (1, 1) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly one: Vector2;
    /** (Infinity on both axes) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly positiveInfinity: Vector2;
    /** (1, 0) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly right: Vector2;
    /** (0, 1) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly up: Vector2;
    /** (0, 0) as a new Vector2 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly zero: Vector2;
    /** A new Vector2: this plus (x, y), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    add(x: number, y: number): Vector2;
    add(value: { x: number; y: number } | number[] | number): Vector2;
    /** The angle to another vector in radians, 0–π; 0 when either has zero length. */
    angleTo(value: { x: number; y: number } | number[]): number;
    /** The angle to another vector in degrees, 0–180; 0 when either has zero length. */
    angleToDegrees(value: { x: number; y: number } | number[]): number;
    /** The distance to a vector or array. */
    distanceTo(value: { x: number; y: number } | number[]): number;
    /** The squared distance to a vector or array, cheaper than distanceTo. */
    distanceToSquared(value: { x: number; y: number } | number[]): number;
    /** A new Vector2: this divided by (x, y), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. A zero divisor component throws an Error "Division by zero". */
    div(x: number, y: number): Vector2;
    div(value: { x: number; y: number } | number[] | number): Vector2;
    /** The dot product with (x, y), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    dot(x: number, y: number): number;
    dot(value: { x: number; y: number } | number[] | number): number;
    /** A new Vector2 of the reciprocals (1/x, 1/y); a zero component gives Infinity. Not the negation. */
    inverse(): Vector2;
    /** The range-first overload checks each axis. The value-first overload checks Euclidean distance. */
    isInRange(value: { x: number; y: number } | number[], range: number): boolean;
    isInRange(range: number, value: { x: number; y: number } | number[]): boolean;
    isInRange(range: number, x: number, y: number): boolean;
    /** The Euclidean length. */
    readonly length: number;
    readonly lengthSquared: number;
    /** A new Vector2 ratio of the way from this to the other: 0 this, 1 the other; ratio is not clamped. */
    lerp(value: { x: number; y: number } | number[], ratio: number): Vector2;
    lerp(ratio: number, value: { x: number; y: number } | number[]): Vector2;
    lerp(ratio: number, x: number, y: number): Vector2;
    /** A new Vector2: this times (x, y), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    mul(x: number, y: number): Vector2;
    mul(value: { x: number; y: number } | number[] | number): Vector2;
    /** A new Vector2 with every component negated. */
    negative(): Vector2;
    /** A new Vector2 of length 1 in the same direction; for a zero vector a new (0, 0). */
    normalize(): Vector2;
    readonly normalized: Vector2;
    /** A new Vector2: this minus (x, y), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    sub(x: number, y: number): Vector2;
    sub(value: { x: number; y: number } | number[] | number): Vector2;
    /** [x, y] as a new array. */
    toArray(): [number, number];
    /** A new Vector2: every component multiplied by 180/π. */
    toDegrees(): Vector2;
    /** A new Vector2 with every component rounded to precision decimals (4 by default; outside 0–100 throws RangeError). */
    toFixed(precision?: number): Vector2;
    /** A new Vector2: every component multiplied by π/180. */
    toRadians(): Vector2;
    /** Text such as "Vector2{ x: 1.0000, y: 2.0000 }", four decimals per component. */
    toString(): string;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    x: number;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    y: number;
}

export class Vector3 {
    /** Creates a 3D vector from three numbers, an array, an object with x, y, z (another Vector3 among them), or one number for all three; a missing or non-numeric component is 0, so `new Vector3()` is 0, 0, 0. */
    constructor(x: number, y: number, z?: number);
    constructor(value?: number);
    constructor(xyz: number[]);
    constructor(v: Vector3Like);
    /** (0, -1, 0) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly back: Vector3;
    /** (0, 0, -1) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly down: Vector3;
    /** (0, 1, 0) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly forward: Vector3;
    /** Creates a vector from coordinates in `x, y, z` order. */
    static fromArray(values: readonly number[]): Vector3;
    /** Creates a vector from the fields `x, y, z`. */
    static fromObject(value: Vector3Like): Vector3;
    /** (-1, 0, 0) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly left: Vector3;
    /** (-Infinity on every axis) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly negativeInfinity: Vector3;
    /** (1, 1, 1) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly one: Vector3;
    /** (Infinity on every axis) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly positiveInfinity: Vector3;
    /** (1, 0, 0) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly right: Vector3;
    /** (0, 0, 1) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly up: Vector3;
    /** (0, 0, 0) as a new Vector3 on every read, so changing it affects nothing else; the property itself is read-only. */
    static readonly zero: Vector3;
    /** A new Vector3: this plus (x, y, z), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    add(x: number, y: number, z?: number): Vector3;
    add(value: Vector3Like | number[] | number): Vector3;
    /** The angle to another vector in radians, 0–π; 0 when either has zero length. */
    angleTo(value: Vector3Like | number[]): number;
    /** The angle to another vector in degrees, 0–180; 0 when either has zero length. */
    angleToDegrees(value: Vector3Like | number[]): number;
    /** A new Vector3: the cross product of this and (x, y, z), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    cross(x: number, y: number, z?: number): Vector3;
    cross(value: Vector3Like | number[] | number): Vector3;
    /** The distance to a vector or array. */
    distanceTo(value: Vector3Like | number[]): number;
    /** The squared distance to a vector or array, cheaper than distanceTo. */
    distanceToSquared(value: Vector3Like | number[]): number;
    /** A new Vector3: this divided by (x, y, z), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. A zero divisor component throws an Error "Division by zero". */
    div(x: number, y: number, z?: number): Vector3;
    div(value: Vector3Like | number[] | number): Vector3;
    /** The dot product with (x, y, z), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    dot(x: number, y: number, z?: number): number;
    dot(value: Vector3Like | number[] | number): number;
    /** A new Vector3 of the reciprocals (1/x, 1/y, 1/z); a zero component gives Infinity. Not the negation. */
    inverse(): Vector3;
    /** The range-first overload checks each axis. The value-first overload checks Euclidean distance. */
    isInRange(value: Vector3Like | number[], range: number): boolean;
    isInRange(range: number, value: Vector3Like | number[]): boolean;
    isInRange(range: number, x: number, y: number, z: number): boolean;
    /** The Euclidean length. */
    readonly length: number;
    readonly lengthSquared: number;
    /** A new Vector3 ratio of the way from this to the other: 0 this, 1 the other; ratio is not clamped. */
    lerp(value: Vector3Like | number[], ratio: number): Vector3;
    lerp(ratio: number, value: Vector3Like | number[]): Vector3;
    lerp(ratio: number, x: number, y: number, z: number): Vector3;
    /** A new Vector3: this times (x, y, z), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    mul(x: number, y: number, z?: number): Vector3;
    mul(value: Vector3Like | number[] | number): Vector3;
    /** A new Vector3 with every component negated. */
    negative(): Vector3;
    /** A new Vector3 of length 1 in the same direction; for a zero vector a new (0, 0, 0). */
    normalize(): Vector3;
    readonly normalized: Vector3;
    /** A new Vector3: this minus (x, y, z), a vector or array component-wise, or one number on every component; a missing or non-numeric component counts as 0. */
    sub(x: number, y: number, z?: number): Vector3;
    sub(value: Vector3Like | number[] | number): Vector3;
    /** [x, y, z] as a new array. */
    toArray(): [number, number, number];
    /** A new Vector3: every component multiplied by 180/π. */
    toDegrees(): Vector3;
    /** A new Vector3 with every component rounded to precision decimals (4 by default; outside 0–100 throws RangeError). */
    toFixed(precision?: number): Vector3;
    /** A new Vector3: every component multiplied by π/180. */
    toRadians(): Vector3;
    /** Text such as "Vector3{ x: 1.0000, y: 2.0000, z: 3.0000 }", four decimals per component. */
    toString(): string;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    x: number;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    y: number;
    /** A plain field: assigning stores the value as given (the constructor turns NaN into 0). */
    z: number;
}

export class Vehicle {
    /** Runtime-created vehicle. Use `await varion.createNativeVehicle(model, pos, heading)` to create a networked vehicle. */
    private constructor();
    /** instanceof Vehicle holds for every Vehicle and every NativeVehicle. */
    static [Symbol.hasInstance](value: unknown): value is Vehicle | NativeVehicle;
    /** Every valid old-path vehicle, then every native vehicle the host mirrors. A new array on each read. */
    static readonly all: (Vehicle | NativeVehicle)[];
    /** How many vehicles Vehicle.all holds now, native ones included. */
    static readonly count: number;
    /** The valid old-path vehicle of that network id, else the native vehicle of that script id; null for none. */
    static getByID(id: number): Vehicle | NativeVehicle | null;
    /** Throttle 0..1 as its owner's client reports it: the drive force of its wheels, averaged; 0 until reported, and not reported by a client that cannot read the wheels. */
    readonly accelerationLevel: number;
    /** Integer station index 0..18, or 255 to disable the radio. */
    activeRadioStation: number;
    /** The old-path vehicle that attachTo attached to this one, by this host's record; null for none. Not a boolean, unlike attached on players, peds and objects: whether this vehicle is attached itself reads attachedTo. */
    readonly attached: Vehicle | null;
    /** The parent attachTo attached it to, of any kind (a player, vehicle, ped or object), while it is attached: null before an attach, after detach() and once that parent is gone (the server then detaches it itself). */
    readonly attachedTo: Player | Vehicle | Ped | Object | null;
    /** Use degrees with an optional offset in metres. The seven-argument form uses radians, inverted fixed rotation, ownBone 0 and entityBone 0 for players or peds. Invalid targets, bone names and native vehicle or ped parents throw. Server refusal rejects the promise. */
    attachTo(parent: Entity, boneIndex?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRotation?: boolean): Promise<boolean>;
    attachTo(parent: Entity, entityBone: number, ownBone: number, pos: Vector3Like, rot: Vector3Like, enableCollisions: boolean, noFixedRotation: boolean): Promise<boolean>;
    /** Whether its boat anchor is down, by the server's record (false by default); assigning sends it to the clients that have it (SET_BOAT_ANCHOR). Only scripts change it: an owner's sync keeps it. */
    boatAnchorActive: boolean;
    /** Requires a finite value, clamped to 0..1000 and truncated to an integer. */
    bodyAdditionalHealth: number;
    /** Requires a finite value, clamped to 0..1000 and truncated to an integer. */
    bodyHealth: number;
    /** Brake 0..1 as its owner's client reports it: the brake pressure of its wheels, averaged; 0 until reported. */
    readonly brakeLevel: number;
    /** Whether it collides, by the server's record (true by default). Assigning sends it to the clients that have it; for one that is gone it throws. */
    collision: boolean;
    /** Requires a finite value, clamped to 0..255 and truncated to an integer. The vehicle gets a new number once: flares fired since are not taken off here, and the number it already holds does not refill them. */
    counterMeasureCount: number;
    /** Its custom primary colour as an RGBA: (0, 0, 0, 255) while none is set (isPrimaryColorRGB tells). Assigning {r, g, b} sets it; null clears it. */
    get customPrimaryColor(): RGBA;
    set customPrimaryColor(value: RGBALike | null);
    /** Its custom secondary colour as an RGBA: (0, 0, 0, 255) while none is set (isSecondaryColorRGB tells). Assigning {r, g, b} sets it; null clears it. */
    get customSecondaryColor(): RGBA;
    set customSecondaryColor(value: RGBALike | null);
    /** Whether it has custom tyres (false by default), as its appearance on the server says: its owner's report or a script's change. Assigning sends it to the clients that have it with its appearance. */
    customTires: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Requires a finite value, clamped to 0..255 and truncated to an integer. Only the server's record: no client applies it to GTA. */
    darkness: number;
    /** Dashboard palette colour; assigning sends it to the clients that have it, the server clamping it to 0..255 (the fraction is dropped). It reads back clamped to 0..255, as the server keeps it. */
    dashboardColor: number;
    /** Whether its lights are on, as its owner reports them; assigning makes the clients that have it force the lights on or off (SET_VEHICLE_LIGHTS) until the owner's next sync reports GTA's state. */
    daylightOn: boolean;
    /** Removes the key from this host's own metadata: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `streamSyncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name of deleteStreamSyncedMeta: the same function. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `syncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name of deleteSyncedMeta: the same function. */
    deleteSyncedMetaData(key: string): boolean;
    /** Sets `valid` to `false` immediately. Await `true` for server confirmation. A refusal restores `valid` and returns `false`. A second call while waiting returns `false`. After removal only `id` and `valid` remain readable, and another `destroy()` throws `Invalid base object`. */
    destroy(): Promise<boolean>;
    /** Whether it is wrecked, by the server's record: set once its owner reports engine health -4000 or body health 0, cleared only by repair(). */
    readonly destroyed: boolean;
    /** Detaches it and resolves true once the server started the detach; false when it was not attached on the server or is invalid. On true this host's record (attached, attachedTo) clears; rejects when the server does not answer in 5 s. */
    detach(): Promise<boolean>;
    /** The dimension it is in (0 by default). Assigning a 32-bit integer (else a RangeError; the fraction is dropped) moves it there: its occupants are put out and it loses its owner. */
    dimension: number;
    /** Dirt level 0..15 (0 by default); an assigned value is clamped to 0..15 (a non-number reads 0) and sent to the clients that have it (SET_VEHICLE_DIRT_LEVEL). */
    dirtLevel: number;
    /** Index must be an integer from 0 to 7. */
    doesWheelHasTire(index: number): boolean;
    /** Drift mode (reduced grip: SET_VEHICLE_REDUCE_GRIP on the clients that have it), by the server's record, false by default. Only scripts change it: an owner's sync keeps it. */
    driftModeEnabled: boolean;
    /** The connected player in seat 1 by the server's record of confirmed entries; null when nobody drives. */
    readonly driver: Player | null;
    /** Requires a finite value, clamped to -4000..1000 and truncated to an integer. */
    engineHealth: number;
    /** Whether its engine runs, as its owner reports it (GET_IS_VEHICLE_ENGINE_RUNNING); assigning sets it on the clients that have it (SET_VEHICLE_ENGINE_ON) until the owner's next sync. */
    engineOn: boolean;
    /** Always false: nothing sets it, neither a script (there is no setter) nor its owner's sync, and GTA has no native that reads it. */
    readonly flamethrowerActive: boolean;
    /** The front wheel part (mod slot 23) as its owner reports it: 0 for stock or unknown, GTA's mod n is n + 1; setMod(23, ...) and setWheels change it too. */
    readonly frontWheels: number;
    /** Whether it is frozen in place, by the server's record (false by default); assigning sends it to the clients that have it, and throws for a removed one. */
    frozen: boolean;
    /** Its gear as its owner reports it (0..15); 0 until reported. */
    readonly gear: number;
    /** Its colours, plate, mods, extras, liveries, tint, neon, tyre smoke and dirt by the server's record, as base64 of Varion's own JSON (not GTA's format); setAppearanceDataBase64 takes it back. */
    getAppearanceDataBase64(): string;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    getArmoredWindowHealth(index: number): number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    getArmoredWindowShootCount(index: number): number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 1. */
    getBumperDamageLevel(index: number): number;
    /** Its light, window, bumper and part damage and armoured windows by the server's record, as base64 of Varion's own JSON (not GTA's format); setDamageStatusBase64 takes it back. */
    getDamageStatusBase64(): string;
    /** Door 0..7 as a VehicleDoorState number by the server's record: 0 closed, else the level setDoorState gave while the door is open, 7 otherwise. Only setDoorState and repair() change it (a door opened in GTA does not); a door outside 0..7 throws a RangeError. */
    getDoorState(door: number): number;
    /** Whether extra 0..15 is on by the server's record (setExtra, or its owner's appearance report); false for one never reported. Outside 0..15 throws a RangeError. */
    getExtra(extraId: number): boolean;
    /** Engine, siren, handbrake, roof, lights, lock state, lights multiplier, headlight colour, radio, light state and horn by the server's record, as base64 of Varion's own JSON (not GTA's format); setGamestateDataBase64 takes it back. */
    getGamestateDataBase64(): string;
    /** Engine, petrol tank and body health, wheel health and the tyre, detached and on-fire wheel masks by the server's record, as base64 of Varion's own JSON (not GTA's format); setHealthDataBase64 takes it back. */
    getHealthDataBase64(): string;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleMeta, K>;
    /** The keys of this host's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The part in slot 0..49 by the server's record (setMod, or its owner's appearance report): 0 for stock or unknown, GTA's mod n is n + 1. A slot outside 0..49 throws a RangeError. */
    getMod(slot: number): number;
    /** How many mods its model has in slot 0..49 (GET_NUM_VEHICLE_MODS on its owner's client); 0 until reported. A slot outside 0..49 throws a RangeError. */
    getModsCount(slot: number): number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 5. */
    getPartBulletHoles(index: number): number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 5. */
    getPartDamageLevel(index: number): number;
    /** Manual engine control, drift mode, boat anchor, script max speed, countermeasures, weapon capacities and the hybrid and rocket values by the server's record, as base64 of Varion's own JSON (not GTA's format); setScriptDataBase64 takes it back. */
    getScriptDataBase64(): string;
    /** The value setStreamSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMeta: the same function. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>;
    /** Another name of getStreamSyncedMetaKeys: the same function. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys setStreamSyncedMeta stored, as this host keeps them. */
    getStreamSyncedMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** Another name of getSyncedMeta: the same function. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVehicleSyncedMeta, K>;
    /** Another name of getSyncedMetaKeys: the same function. */
    getSyncedMetaDataKeys(): string[];
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** Index must be an integer from 0 to 7. -1 is no limit, GTA's default for every slot. */
    getWeaponCapacity(index: number): number;
    /** Wheel index must be an integer from 0 to 7. */
    getWheelCamber(wheel: number): number;
    /** Wheel index must be an integer from 0 to 7. 1000 (whole, as GTA starts a wheel) until a client that has the car reports it or a script sets it. */
    getWheelHealth(wheel: number): number;
    /** Wheel index must be an integer from 0 to 7. */
    getWheelHeight(wheel: number): number;
    /** Wheel index must be an integer from 0 to 7. */
    getWheelRimRadius(wheel: number): number;
    /** Wheel index must be an integer from 0 to 7. */
    getWheelTrackWidth(wheel: number): number;
    /** Wheel index must be an integer from 0 to 7. */
    getWheelTyreRadius(wheel: number): number;
    /** Wheel index must be an integer from 0 to 7. */
    getWheelTyreWidth(wheel: number): number;
    /** Whether its handbrake is on, as its owner's client reports it: whether the player who drives it holds the handbrake control (false for a vehicle nobody of that client drives). Assigning sets it on the clients that have it (SET_VEHICLE_HANDBRAKE) until the owner's next sync reports it again. */
    handbrakeActive: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. */
    readonly hasArmoredWindows: boolean;
    /** Whether this host's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key, as this host keeps them. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Another name of hasStreamSyncedMeta: the same function. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key, as this host keeps them. */
    hasSyncedMeta(key: string): boolean;
    /** Another name of hasSyncedMeta: the same function. */
    hasSyncedMetaData(key: string): boolean;
    /** True after setTimedExplosion(true, ...) until it is set false; the server holds it, its owner does not report it. */
    readonly hasTimedExplosion: boolean;
    /** Requires a finite value, clamped to 0..255 and truncated to an integer. The colour of xenon headlights, 0 to 12 in GTA, 0 for a new vehicle; toggleMod(22, true) switches xenon on. 255 leaves the colour as it is. */
    headlightColor: number;
    /** Main rotor health as its owner reports it, 1000 by default. The server takes only lower values from the owner; repair() sets it back to 1000. A vehicle that is no helicopter reads 0 once its owner synced. */
    readonly heliMainRotorHealth: number;
    /** Tail rotor health as its owner reports it, 1000 by default. The server takes only lower values from the owner; repair() sets it back to 1000. A vehicle that is no helicopter reads 0 once its owner synced. */
    readonly heliTailRotorHealth: number;
    /** Whether its horn sounds, as the server holds it; assigning true makes the other clients that have it sound the horn in short pulses until it is false. */
    hornActive: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Only the server's record: no client applies it to GTA. */
    hybridExtraActive: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Requires a finite value, clamped to -2147483648..2147483647 and truncated to an integer. Only the server's record: no client applies it to GTA. */
    hybridExtraState: number;
    /** Its network id, which clients know it by; after it is removed, a new entity may get the same id. */
    readonly id: number;
    /** Its turn indicators: 0 off, 1 left, 2 right, 3 both (hazard lights), as VehicleIndicatorLights.BlinkLeft and BlinkRight. GTA does not send them, Varion does: every player whose GTA has the car sees the same blink. Its owner's client reports what the car shows (its driver, a client script, GTA's driving task); assigning sets it on every copy at once, the owner's included. Anything but 0..3 throws a RangeError. */
    indicatorLights: number;
    /** Interior palette colour; assigning sends it to the clients that have it, the server clamping it to 0..255 (the fraction is dropped). It reads back clamped to 0..255, as the server keeps it. */
    interiorColor: number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    isLightDamaged(index: number): boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Whether it is a mission train, false by default. Only the server's record: no client applies it to GTA, where a train is a mission train from its creation (CREATE_MISSION_TRAIN). */
    isMissionTrain: boolean;
    /** Whether a custom primary colour is set (customPrimaryColor). */
    readonly isPrimaryColorRGB: boolean;
    /** Whether a custom secondary colour is set (customSecondaryColor). */
    readonly isSecondaryColorRGB: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    isSpecialLightDamaged(index: number): boolean;
    /** Set to `true` to remove the owner and disable migration. The server controls the position until you set it to `false` to allow owner assignment again. A fixed player owner does not count as static. */
    isStaticEntity: boolean;
    /** Whether the toggle mod of slot 0..49 is on (turbo 18, tyre smoke 20, xenon 22) by the server's record (toggleMod, or its owner's report); false when unknown. A slot outside 0..49 throws a RangeError. */
    isToggleModOn(slot: number): boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Whether it is the last carriage of a train, false by default. Only the server's record: no client applies it to GTA, which fixes a train's carriages when it creates it. */
    isTrainCaboose: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Whether it is a train's engine, false by default. Only the server's record: no client applies it to GTA, which fixes a train's carriages when it creates it. */
    isTrainEngine: boolean;
    /** Whether the tyre of wheel 0..7 is burst: its owner's GTA or setWheelBurst bursts one, and only setWheelBurst(wheel, false), setWheelFixed or repair() fix it. A wheel outside 0..7 throws a RangeError. */
    isWheelBurst(wheel: number): boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    isWheelDetached(index: number): boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    isWheelOnFire(index: number): boolean;
    /** Whether window 0..7 is smashed by the server's record, which only setWindowDamaged and repair() change (a window broken in GTA does not). A window outside 0..7 throws a RangeError. */
    isWindowDamaged(window: number): boolean;
    /** Whether window 0..7 is rolled down by the server's record, which only setWindowOpened and repair() change. A window outside 0..7 throws a RangeError. */
    isWindowOpened(window: number): boolean;
    /** Always "vehicle", a native vehicle's too. */
    readonly kind: "vehicle";
    /** Landing gear state 0..5 as its owner reports it (GET_LANDING_GEAR_STATE), 5 is broken; 0 for a vehicle without landing gear or until reported. */
    readonly landingGearState: number;
    /** Requires a finite value, clamped to 0..100 with float32 precision. */
    lightsMultiplier: number;
    /** Requires a finite value, clamped to 0..255 and truncated to an integer. */
    lightState: number;
    /** Livery index, -1 for none (the default); assigning sends it to the clients that have it (a negative value is none, the server caps others at 254). It reads back as the server keeps it: -1 for a negative value, others capped at 254. */
    livery: number;
    /** Requires a finite value, clamped to 0..10 and truncated to an integer. VehicleLockState: 1 unlocked, 2 locked. */
    lockState: number;
    /** The server's record only (false by default): no client applies it. Only scripts change it: an owner's sync keeps it. */
    manualEngineControl: boolean;
    /** Its model hash. Assigning a name (hashed) or a 32-bit hash makes the clients that have it get it anew with the new model; an empty name or a non-integer throws a TypeError, 0 a RangeError, and nothing changes. */
    get model(): number;
    set model(value: number | string);
    /** Mod kit index, 0 by default, -1 for none; assigning sends it to the clients that have it (a negative value is none, the server caps others at 255). It reads back as the server keeps it: -1 for a negative value, others capped at 254. */
    modKit: number;
    /** How many mod kits its model has (GET_NUM_MOD_KITS on its owner's client, at most 2); 0 until reported. */
    readonly modKitsCount: number;
    /** Its neon tubes as { left, right, front, back } by the server's record, a copy. Assigning takes that object (a side it leaves out keeps its state; an array of four in GTA's order left, right, front, back is taken too) and sends each to the clients that have it. */
    get neon(): { left: boolean; right: boolean; front: boolean; back: boolean };
    set neon(value: { left?: boolean; right?: boolean; front?: boolean; back?: boolean } | boolean[]);
    /** Neon colour, white by default, alpha 255. Assigning {r, g, b} (each clamped to 0..255 and rounded; a missing one is 0) sends it to the clients that have it. */
    get neonColor(): RGBA;
    set neonColor(value: RGBALike);
    /** The player whose client simulates it, by the server's last record; null with none. It changes when the server hands it over (netOwnerChange; setNetOwner does not change it before that) and at once with resetNetOwner. */
    readonly netOwner: Player | null;
    /** True while a script keeps its owner from changing (setNetOwner or resetNetOwner with disableMigration), by the server's record. */
    readonly netOwnershipDisabled: boolean;
    /** Whether its high beams are on, as its owner reports them; assigning sets them on the clients that have it (SET_VEHICLE_FULLBEAM) until the owner's next sync. */
    nightlightOn: boolean;
    /** Number plate style, -1 by default; assigning sends it to the clients that have it (a negative value is none, the server caps others at 255). It reads back as the server keeps it: -1 for a negative value, others capped at 254. */
    numberPlateIndex: number;
    /** Its plate text, up to 8 characters. Assigning cuts the text to 8 (null or undefined is empty, 0 is "0"), and the server turns characters outside printable ASCII into "?". */
    numberPlateText: string;
    /** Seat -> player for every occupied seat, the driver (seat 1) included. */
    readonly passengers: IVehiclePassenger;
    /** Pearlescent palette colour; assigning sends it to the clients that have it, the server clamping it to 0..255 (the fraction is dropped). It reads back clamped to 0..255, as the server keeps it. */
    pearlColor: number;
    /** Requires a finite value, clamped to -1000..1000 and truncated to an integer. */
    petrolTankHealth: number;
    /** Its position as the server last synced it. Assigning moves it on the server and every client; a component that is not a finite number throws a TypeError, and one beyond 100000 m a RangeError; nothing moves then. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Primary palette colour; assigning sends it to the clients that have it, the server clamping it to 0..255 (the fraction is dropped). It reads back clamped to 0..255, as the server keeps it. */
    primaryColor: number;
    /** Its rotation as a quaternion, computed from rot (degrees). Assigning converts the quaternion (normalised; a zero one is no rotation) to degrees and assigns rot. */
    get quaternion(): Quaternion;
    set quaternion(value: { x: number; y: number; z: number; w: number });
    /** The rear wheel part (mod slot 24) as its owner reports it: 0 for stock or unknown, GTA's mod n is n + 1; setMod(24, ...) and setRearWheels change it too. */
    readonly rearWheels: number;
    /** Fixes it on every client that has it (SET_VEHICLE_FIXED) and in the server's state: health 1000, doors shut, tyres, wheels, lights and bodywork whole, windows whole and up. repairsCount goes up (at most 255), and damage its owner reports in the next 1.5 s is ignored. */
    repair(): void;
    /** How many times repair() fixed it, at most 255; the server counts it. */
    readonly repairsCount: number;
    /** Takes its owner away: without disableMigration the ordinary hand-overs give it to a player again, with it the server alone places it. netOwner reads null at once; a removed entity is ignored. */
    resetNetOwner(disableMigration?: boolean): void;
    /** Requires a finite value, clamped to 0..10000 with float32 precision. */
    rocketRefuelSpeed: number;
    /** Whether its convertible roof is up, by the server's record (true by default); assigning raises or lowers it on the clients that have it. Only scripts change it: an owner's sync keeps it. */
    roofClosed: boolean;
    /** Roof livery index, -1 for none (the default); assigning sends it to the clients that have it (a negative value is none, the server caps others at 255). It reads back as the server keeps it: -1 for a negative value, others capped at 254. */
    roofLivery: number;
    /** The same as roofClosed: reading gives it, assigning assigns it. */
    roofState: boolean;
    /** Its rotation in radians, as the server last synced it. Assigning sets it on the server and the clients that have it: non-finite components become 0, and the server ignores a rotation with a component beyond 36000. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** The same as rot (radians): reading gives rot, assigning assigns it. */
    get rotation(): Vector3;
    set rotation(value: Vector3Like);
    /** Engine rpm 0..1 as its owner reports it; 0 until reported. */
    readonly rpm: number;
    /** Requires a finite value, clamped to 0..10000 with float32 precision. */
    scriptMaxSpeed: number;
    /** Secondary palette colour; assigning sends it to the clients that have it, the server clamping it to 0..255 (the fraction is dropped). It reads back clamped to 0..255, as the server keeps it. */
    secondaryColor: number;
    /** Applies what getAppearanceDataBase64 returned through the setters, each of which may throw as it would; invalid base64 or JSON, or a payload of another kind, throws a TypeError. */
    setAppearanceDataBase64(data: string): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. Finite values are clamped to 0..65535 and truncated. */
    setArmoredWindowHealth(index: number, value: number): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. Finite values are clamped to 0..255 and truncated. */
    setArmoredWindowShootCount(index: number, value: number): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 1. Finite values are clamped to 0..2 and truncated. */
    setBumperDamageLevel(index: number, value: number): void;
    /** Applies what getDamageStatusBase64 returned through the setters; invalid base64 or JSON, or a payload of another kind, throws a TypeError. Armoured window values are applied only from a vehicle with armoured windows (they then mark this one as having them); an older payload without that flag counts as such with a value above zero. */
    setDamageStatusBase64(data: string): void;
    /** Takes a VehicleDoorState number (0 shuts, 1..7 opens, 255 changes nothing) or a boolean, and opens (SET_VEHICLE_DOOR_OPEN) or shuts door 0..7 on every client that has it. getDoorState reads the level back, but clients open the door fully for any level: the wire carries open or shut alone. A door outside 0..7 throws a RangeError. */
    setDoorState(door: number, state: number | boolean): void;
    /** Turns extra 0..15 on or off on every client that has it, and for those that get it later. Outside 0..15 throws a RangeError. */
    setExtra(extraId: number, enabled: boolean): void;
    /** Applies what getGamestateDataBase64 returned through the setters, each of which may throw as it would; invalid base64 or JSON, or a payload of another kind, throws a TypeError. */
    setGamestateDataBase64(data: string): void;
    /** Applies what getHealthDataBase64 returned through the setters, each of which may throw as it would (the tyre, detached and fire masks go to all 8 wheels); invalid base64 or JSON, or a payload of another kind, throws a TypeError. */
    setHealthDataBase64(data: string): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    setLightDamaged(index: number, state: boolean): void;
    /** Stores a value under the key in this host's own metadata, which no client sees; an object alone sets each of its keys. metaChange fires unless the value is the same (Object.is); the key is turned into a string. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomVehicleMeta>): void;
    /** Sets the part of slot 0..49 on every client that has it: 0 is stock and n is GTA's mod n - 1; 0..255, clamped and truncated. A slot outside 0..49 throws a RangeError, a non-finite value a TypeError. */
    setMod(slot: number, value: number): void;
    /** Requests ownership, optionally blocking migration. Watch `netOwnerChange` for confirmation. The server may skip distant, unspawned or dead players and those in another dimension. A removed entity or invalid player throws. */
    setNetOwner(player: Player, disableMigration?: boolean): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 5. Finite values are clamped to 0..255 and truncated. */
    setPartBulletHoles(index: number, value: number): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 5. Finite values are clamped to 0..3 and truncated. */
    setPartDamageLevel(index: number, value: number): void;
    /** setMod(24, wheelId): the rear wheel part, 0 for stock, GTA's mod n is n + 1; wheelId is truncated to an integer. */
    setRearWheels(wheelId: number): void;
    /** Applies what getScriptDataBase64 returned through the setters, each of which may throw as it would; invalid base64 or JSON, or a payload of another kind, throws a TypeError. */
    setScriptDataBase64(data: string): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Turns its searchlight on or off on the clients that have it (SET_VEHICLE_SEARCHLIGHT). The entity must be valid or null (else a TypeError; a native one too) but is not used: GTA's searchlight takes no target, so the light is not aimed at it. */
    setSearchLightTo(entity: Player | Vehicle | Ped | Object | null, state: boolean): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. */
    setSpecialLightDamaged(index: number, state: boolean): void;
    /** Clients receive the value when they stream in the entity. Fires `streamSyncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomVehicleStreamSyncedMeta>): void;
    /** Another name of setStreamSyncedMeta: the same function. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomVehicleStreamSyncedMeta>): void;
    /** Sends the value to all connected clients. Fires `syncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomVehicleSyncedMeta>): void;
    /** Another name of setSyncedMeta: the same function. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomVehicleSyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomVehicleSyncedMeta>): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Enabling requires a valid player. Finite time is clamped to 0..4294967295 and truncated. Applying the configured delay in GTA remains partial. */
    setTimedExplosion(state: boolean, culprit?: Player | null, time?: number): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Names its train's engine in the server's record: a valid old-path vehicle (else a TypeError; a native one too) or null. Takes a vehicle despite the name; no client applies it, as GTA links carriages only when it creates a train. */
    setTrainEngineId(vehicle: Vehicle | null): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Names the carriage behind it in the server's record: a valid old-path vehicle (else a TypeError; a native one too) or null. Takes a vehicle despite the name; no client applies it, as GTA links carriages only when it creates a train. */
    setTrainLinkedToBackwardId(vehicle: Vehicle | null): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Names the carriage in front of it in the server's record: a valid old-path vehicle (else a TypeError; a native one too) or null. Takes a vehicle despite the name; no client applies it, as GTA links carriages only when it creates a train. */
    setTrainLinkedToForwardId(vehicle: Vehicle | null): void;
    /** Index must be an integer from 0 to 7. A value below 0 is -1, no limit; others are clamped to 0..65534 and truncated. The vehicle gets a new number once: shots fired since are not taken off here, and the number it already holds does not refill it. */
    setWeaponCapacity(index: number, value: number): void;
    /** Bursts the tyre of wheel 0..7 to the rim (SET_VEHICLE_TYRE_BURST) on every client that has it, or with burst false fixes it; burst defaults to true. A wheel outside 0..7 throws a RangeError. */
    setWheelBurst(wheel: number, burst?: boolean): void;
    /** Wheel index must be an integer from 0 to 7. Finite values are clamped to -10..10 and stored as float32. */
    setWheelCamber(wheel: number, value: number): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. A client that has the car breaks the wheel off its copy with GTA’s own break-off (alight if setWheelOnFire says so); GTA cannot put a wheel back, so false only changes the server’s record. */
    setWheelDetached(index: number, state: boolean): void;
    /** GTA's SET_VEHICLE_TYRE_FIXED for wheel 0..7: setWheelBurst(wheel, false) and setWheelHasTire(wheel, true). Wheel health, fire and a detached wheel stay as they are; repair() restores those. */
    setWheelFixed(wheel: number): void;
    /** Index must be an integer from 0 to 7. */
    setWheelHasTire(index: number, state: boolean): void;
    /** Wheel index must be an integer from 0 to 7. Finite values are clamped to -100000..100000 and stored as float32. */
    setWheelHealth(wheel: number, value: number): void;
    /** Wheel index must be an integer from 0 to 7. Finite values are clamped to -10..10 and stored as float32. */
    setWheelHeight(wheel: number, value: number): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Index must be an integer from 0 to 7. A client sets the wheel alight only as it breaks off (setWheelDetached); GTA has no fire for a wheel that stays on. */
    setWheelOnFire(index: number, state: boolean): void;
    /** Wheel index must be an integer from 0 to 7. Finite values are clamped to 0..10 and stored as float32. */
    setWheelRimRadius(wheel: number, value: number): void;
    /** Sets wheelType and the front wheel part (setMod(23, wheelId): 0 for stock, GTA's mod n is n + 1); both are truncated to integers. */
    setWheels(wheelType: number, wheelId: number): void;
    /** Wheel index must be an integer from 0 to 7. Finite values are clamped to -10..10 and stored as float32. */
    setWheelTrackWidth(wheel: number, value: number): void;
    /** Wheel index must be an integer from 0 to 7. Finite values are clamped to 0..10 and stored as float32. */
    setWheelTyreRadius(wheel: number, value: number): void;
    /** Wheel index must be an integer from 0 to 7. Finite values are clamped to 0..10 and stored as float32. */
    setWheelTyreWidth(wheel: number, value: number): void;
    /** Smashes window 0..7 (SMASH_VEHICLE_WINDOW) on every client that has it, or with false repairs it (FIX_VEHICLE_WINDOW); damaged defaults to true. A window outside 0..7 throws a RangeError. */
    setWindowDamaged(window: number, damaged?: boolean): void;
    /** Rolls window 0..7 down (ROLL_DOWN_WINDOW) on every client that has it, or with false up again (ROLL_UP_WINDOW); opened defaults to true. A window outside 0..7 throws a RangeError. */
    setWindowOpened(window: number, opened?: boolean): void;
    /** Whether its siren is on, as its owner reports it (IS_VEHICLE_SIREN_ON); assigning sets it on the clients that have it (SET_VEHICLE_SIREN) until the owner's next sync. */
    sirenActive: boolean;
    /** Requires a finite value, clamped to -180..180 with float32 precision. */
    steeringAngle: number;
    /** Whether clients may have it at all (true by default). Assigning false takes it from every client, puts its occupants out and takes its owner away; true lets clients in range get it again; an equal value sends nothing. */
    streamed: boolean;
    /** Metres within which clients get it; 0 (the default) is the server's distance. Assigning is clamped to 0..20000 with the fraction dropped; an equal value sends nothing. */
    streamingDistance: number;
    /** The player setTimedExplosion named, while connected; null for none. */
    readonly timedExplosionCulprit: Player | null;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. */
    readonly timedExplosionTime: number;
    /** The server's time in milliseconds (unsigned 32-bit) of the last state the host got for it; 0 until the first one. */
    readonly timestamp: number;
    /** Tyre smoke colour, white by default, alpha 255. Assigning {r, g, b} (each clamped to 0..255 and rounded; a missing one is 0) sends it to the clients that have it. */
    get tireSmokeColor(): RGBA;
    set tireSmokeColor(value: RGBALike);
    /** Turns the toggle mod of slot 0..49 on or off on every client that has it (turbo 18, tyre smoke 20, xenon 22). A slot outside 0..49 throws a RangeError. */
    toggleMod(slot: number, enabled: boolean): void;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Requires a finite value, clamped to 0..255 and truncated to an integer. */
    trainCarriageConfigIndex: number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Requires a finite value, clamped to 1..25 and truncated to an integer. */
    trainConfigIndex: number;
    /** Requires a finite value, clamped to -1000..1000 with float32 precision. */
    trainCruiseSpeed: number;
    /** The server's record (false by default); while it is true, clients apply trainCruiseSpeed as a negative speed. */
    trainDirection: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Requires a finite value, clamped to -3.4028234663852886e+38..3.4028234663852886e+38 with float32 precision. */
    trainDistanceFromEngine: number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. The vehicle setTrainEngineId named as its train's engine, while it is a valid vehicle; null for none. Despite the name a Vehicle, not an id; only the server's record, no client applies it. */
    readonly trainEngineId: Vehicle | null;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Whether its train doors are forced open, false by default. Only the server's record: no client applies it to GTA. */
    trainForceDoorsOpen: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. The vehicle setTrainLinkedToBackwardId named as the carriage behind it, while it is a valid vehicle; null for none. Despite the name a Vehicle, not an id; only the server's record, no client applies it. */
    readonly trainLinkedToBackwardId: Vehicle | null;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. The vehicle setTrainLinkedToForwardId named as the carriage in front of it, while it is a valid vehicle; null for none. Despite the name a Vehicle, not an id; only the server's record, no client applies it. */
    readonly trainLinkedToForwardId: Vehicle | null;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Whether it has passenger carriages, false by default. Only the server's record: no client applies it to GTA. */
    trainPassengerCarriages: boolean;
    /** Whether clients draw it as a derailed train (SET_RENDER_TRAIN_AS_DERAILED), by the server's record; false by default. */
    trainRenderDerailed: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. Requires a finite value, clamped to 0..11 and truncated to an integer. It is kept and read back, but clients do not move the train to that track: GTA has no native for it, and SWITCH_TRAIN_TRACK would switch the track for the whole world. */
    trainTrackId: number;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. An unnamed train flag, false by default. Only the server's record: no client applies it to GTA. */
    trainUnk1: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. An unnamed train flag, false by default. Only the server's record: no client applies it to GTA. */
    trainUnk2: boolean;
    /** Partially implemented in VARION; some behavior is not applied or reported by the runtime. An unnamed train flag, false by default. Only the server's record: no client applies it to GTA. */
    trainUnk3: boolean;
    /** BaseObjectType.Vehicle (1), a native vehicle's too. */
    readonly type: number;
    /** False from destroy() on, and once the server removed it. Its setters and methods throw then: its id may name another entity already. Once removed every member but valid and id throws "Invalid base object". */
    readonly valid: boolean;
    /** Its velocity as its owner's GTA reports it (GET_ENTITY_VELOCITY). Assigning: non-finite components become 0, the server clamps each to -500..500, and the clients that have it apply it (SET_ENTITY_VELOCITY) until its owner's next sync. */
    get velocity(): Vector3;
    set velocity(value: Vector3Like);
    /** Whether clients show it, by the server's record (true by default); assigning sends it to the clients that have it, and throws for a removed one. */
    visible: boolean;
    /** Wheel palette colour; assigning sends it to the clients that have it, the server clamping it to 0..255 (the fraction is dropped). It reads back clamped to 0..255, as the server keeps it. */
    wheelColor: number;
    /** How many wheels it has, at most 8, as its owner's client reads them from GTA; 0 until reported. A per-wheel setter does not change it. */
    readonly wheelsCount: number;
    /** Wheel type, -1 by default; assigning sends it to the clients that have it (a negative value is none, the server caps others at 255). It reads back as the server keeps it: -1 for a negative value, others capped at 254. */
    wheelType: number;
    /** Window tint index (WindowTint), 0 for a new vehicle; assigning sends it to the clients that have it. A negative value reads back as -1 and leaves the tint as it is; others are capped at 254. */
    windowTint: number;
}

export const VehicleBumper: {
    readonly "0": "Front";
    readonly "1": "Rear";
    readonly Front: 0;
    readonly Rear: 1;
};

export const VehicleBumperDamage: {
    readonly "0": "NotDamaged";
    readonly "1": "Damaged";
    readonly "2": "None";
    readonly Damaged: 1;
    readonly None: 2;
    readonly NotDamaged: 0;
};

export const VehicleDoor: {
    readonly "0": "DriverFront";
    readonly "1": "PassengerFront";
    readonly "2": "DriverRear";
    readonly "3": "PassengerRear";
    readonly "4": "Hood";
    readonly "5": "Trunk";
    readonly DriverFront: 0;
    readonly DriverRear: 2;
    readonly Hood: 4;
    readonly PassengerFront: 1;
    readonly PassengerRear: 3;
    readonly Trunk: 5;
};

export const VehicleDoorState: {
    readonly "0": "Closed";
    readonly "1": "OpenedLevel1";
    readonly "2": "OpenedLevel2";
    readonly "255": "Unknown";
    readonly "3": "OpenedLevel3";
    readonly "4": "OpenedLevel4";
    readonly "5": "OpenedLevel5";
    readonly "6": "OpenedLevel6";
    readonly "7": "OpenedLevel7";
    readonly Closed: 0;
    readonly OpenedLevel1: 1;
    readonly OpenedLevel2: 2;
    readonly OpenedLevel3: 3;
    readonly OpenedLevel4: 4;
    readonly OpenedLevel5: 5;
    readonly OpenedLevel6: 6;
    readonly OpenedLevel7: 7;
    readonly Unknown: 255;
};

export const VehicleLockState: {
    readonly "0": "None";
    readonly "1": "Unlocked";
    readonly "2": "Locked";
    readonly "3": "LockoutPlayerOnly";
    readonly "4": "LockPlayerInside";
    readonly "5": "InitiallyLocked";
    readonly "6": "ForceDoorsShut";
    readonly "7": "LockedCanBeDamaged";
    readonly ForceDoorsShut: 6;
    readonly InitiallyLocked: 5;
    readonly Locked: 2;
    readonly LockedCanBeDamaged: 7;
    readonly LockoutPlayerOnly: 3;
    readonly LockPlayerInside: 4;
    readonly None: 0;
    readonly Unlocked: 1;
};

export const VehicleModType: {
    readonly "0": "Spoiler";
    readonly "1": "FrontBumper";
    readonly "10": "Roof";
    readonly "11": "Engine";
    readonly "12": "Brakes";
    readonly "13": "Transmission";
    readonly "14": "Horn";
    readonly "15": "Suspension";
    readonly "16": "Armor";
    readonly "17": "Unk1";
    readonly "18": "Turbo";
    readonly "19": "Unk2";
    readonly "2": "RearBumper";
    readonly "20": "TireSmoke";
    readonly "21": "Unk3";
    readonly "22": "XenonLights";
    readonly "23": "FrontWheels";
    readonly "24": "BackWheels";
    readonly "25": "Plateholder";
    readonly "26": "VanityPlates";
    readonly "27": "TrimDesign";
    readonly "28": "Ornaments";
    readonly "29": "Dashboard";
    readonly "3": "SideSkirt";
    readonly "30": "Dial";
    readonly "31": "DoorSpeaker";
    readonly "32": "Seats";
    readonly "33": "SteeringWheel";
    readonly "34": "ColumnShifterLeavers";
    readonly "35": "Plaques";
    readonly "36": "Speakers";
    readonly "37": "Trunk";
    readonly "38": "Hydraulics";
    readonly "39": "EngineBlock";
    readonly "4": "Exhaust";
    readonly "40": "AirFilter";
    readonly "41": "Struts";
    readonly "42": "ArchCover";
    readonly "43": "Aerials";
    readonly "44": "Trim";
    readonly "45": "Tank";
    readonly "46": "Windows";
    readonly "47": "Unk4";
    readonly "48": "Livery";
    readonly "5": "Frame";
    readonly "6": "Grille";
    readonly "7": "Hood";
    readonly "8": "Fender";
    readonly "9": "RightFender";
    readonly Aerials: 43;
    readonly AirFilter: 40;
    readonly ArchCover: 42;
    readonly Armor: 16;
    readonly BackWheels: 24;
    readonly Brakes: 12;
    readonly ColumnShifterLeavers: 34;
    readonly Dashboard: 29;
    readonly Dial: 30;
    readonly DoorSpeaker: 31;
    readonly Engine: 11;
    readonly EngineBlock: 39;
    readonly Exhaust: 4;
    readonly Fender: 8;
    readonly Frame: 5;
    readonly FrontBumper: 1;
    readonly FrontWheels: 23;
    readonly Grille: 6;
    readonly Hood: 7;
    readonly Horn: 14;
    readonly Hydraulics: 38;
    readonly Livery: 48;
    readonly Ornaments: 28;
    readonly Plaques: 35;
    readonly Plateholder: 25;
    readonly RearBumper: 2;
    readonly RightFender: 9;
    readonly Roof: 10;
    readonly Seats: 32;
    readonly SideSkirt: 3;
    readonly Speakers: 36;
    readonly Spoiler: 0;
    readonly SteeringWheel: 33;
    readonly Struts: 41;
    readonly Suspension: 15;
    readonly Tank: 45;
    readonly TireSmoke: 20;
    readonly Transmission: 13;
    readonly Trim: 44;
    readonly TrimDesign: 27;
    readonly Trunk: 37;
    readonly Turbo: 18;
    readonly Unk1: 17;
    readonly Unk2: 19;
    readonly Unk3: 21;
    readonly Unk4: 47;
    readonly VanityPlates: 26;
    readonly Windows: 46;
    readonly XenonLights: 22;
};

export const VehicleModelInfo: {
    /** A vehicle of the built-in GTA catalog by hash or name (hashed): its ModelType, default colours, mod kits, extras as bit masks (extra ids 1–31), bones and handling hash. Throws Error for a model the catalog lacks, add-on vehicles included. */
    get(model: number | string): { readonly model: number; readonly modelHash: number; readonly title: string; readonly modelType: number; readonly wheelsCount: number; readonly hasArmoredWindows: boolean; readonly primaryColor: number; readonly secondaryColor: number; readonly pearlColor: number; readonly wheelsColor: number; readonly interiorColor: number; readonly dashboardColor: number; readonly modkits: readonly [boolean, boolean]; readonly extras: number; readonly defaultExtras: number; readonly hasAutoAttachTrailer: boolean; readonly bones: ReadonlyArray<IBoneInfo>; readonly canAttachCars: boolean; readonly handlingNameHash: number; doesExtraExist(extraId: number): boolean; isExtraDefault(extraId: number): boolean };
    /** Not what the server loaded: the model hashes of every vehicle in the built-in catalog of GTA's own vehicles, sorted ascending; the same frozen array on each read. Add-on vehicles of server packs are not in it. */
    readonly loadedVehicleModels: ReadonlyArray<number>;
};

export const VehiclePart: {
    readonly "0": "FrontLeft";
    readonly "1": "FrontRight";
    readonly "2": "MiddleLeft";
    readonly "3": "MiddleRight";
    readonly "4": "RearLeft";
    readonly "5": "RearRight";
    readonly FrontLeft: 0;
    readonly FrontRight: 1;
    readonly MiddleLeft: 2;
    readonly MiddleRight: 3;
    readonly RearLeft: 4;
    readonly RearRight: 5;
};

export const VehiclePartDamage: {
    readonly "0": "NotDamaged";
    readonly "1": "DamagedLevel1";
    readonly "2": "DamagedLevel2";
    readonly "3": "DamagedLevel3";
    readonly DamagedLevel1: 1;
    readonly DamagedLevel2: 2;
    readonly DamagedLevel3: 3;
    readonly NotDamaged: 0;
};

export class VirtualEntity {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every valid virtual entity of every resource; a new array on each read. */
    static readonly all: VirtualEntity[];
    /** How many virtual entities VirtualEntity.all holds now. */
    static readonly count: number;
    /** The valid virtual entity with that id; null for none. */
    static getByID(id: number): VirtualEntity | null;
    /** Always false: the server attaches players, vehicles, peds and objects only. */
    readonly attached: boolean;
    /** Always null: the server attaches players, vehicles, peds and objects only. */
    readonly attachedTo: Player | Vehicle | Ped | Object | null;
    /** Rejects at once with an Error, without asking the server: it attaches players, vehicles, peds and objects only. */
    attachTo(parent: Entity, boneIndex?: number, offset?: Vector3Like, rotation?: Vector3Like, useSoftPinning?: boolean, collision?: boolean, fixedRotation?: boolean): Promise<boolean>;
    attachTo(parent: Entity, entityBone: number, ownBone: number, pos: Vector3Like, rot: Vector3Like, enableCollisions: boolean, noFixedRotation: boolean): Promise<boolean>;
    /** Kept on the server only, false for a virtual entity: clients do not use it. A destroyed entity throws. */
    collision: boolean;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `streamSyncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteStreamSyncedMeta(key: string): boolean;
    /** Another name for `deleteStreamSyncedMeta`. */
    deleteStreamSyncedMetaData(key: string): boolean;
    /** Removes the key on server and receiving clients. Fires `syncedMetaChange` with `undefined`. Returns false if absent. Check `valid` first. Only `id` and `valid` remain readable after removal. */
    deleteSyncedMeta(key: string): boolean;
    /** Another name for `deleteSyncedMeta`. */
    deleteSyncedMetaData(key: string): boolean;
    /** Sets `valid` to `false` immediately. Await `true` for server confirmation. A refusal restores `valid` and returns `false`. A second call while waiting returns `false`. After removal only `id` and `valid` remain readable, and another `destroy()` throws `Invalid base object`. */
    destroy(): Promise<boolean>;
    /** Resolves false at once: a virtual entity is never attached. */
    detach(): Promise<boolean>;
    /** Players whose dimension sees it stream it: those in the same dimension, everyone for -2147483648, and a player in a negative dimension also sees dimension 0. Assigning needs a 32-bit integer (RangeError otherwise; truncated), and a destroyed entity throws. */
    dimension: number;
    /** Kept on the server only, false by default: a virtual entity has nothing to freeze and clients do not use it. A destroyed entity throws. */
    frozen: boolean;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Returns the local value or `undefined` for a missing key. A matching server reply keeps the local representation. An update from another source can replace it with a decoded value. */
    getStreamSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomVirtualEntityStreamSyncedMeta, K>;
    /** Another name for `getStreamSyncedMeta`. */
    getStreamSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomVirtualEntityStreamSyncedMeta, K>;
    /** The keys setStreamSyncedMeta stored. The same function as getStreamSyncedMetaKeys. */
    getStreamSyncedMetaDataKeys(): string[];
    /** The keys setStreamSyncedMeta stored. */
    getStreamSyncedMetaKeys(): string[];
    /** Returns the local value or `undefined` for a missing key. A matching server reply keeps the local representation. An update from another source can replace it with a decoded value. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** Another name for `getSyncedMeta`. */
    getSyncedMetaData<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. The same function as getSyncedMetaKeys. */
    getSyncedMetaDataKeys(): string[];
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** The group it was created in. */
    readonly group: VirtualEntityGroup;
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key. */
    hasStreamSyncedMeta(key: string): boolean;
    /** Whether setStreamSyncedMeta stored a value under the key. The same function as hasStreamSyncedMeta. */
    hasStreamSyncedMetaData(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. The same function as hasSyncedMeta. */
    hasSyncedMetaData(key: string): boolean;
    /** Its network id, from the range players, vehicles, peds and objects share; the server may give it to another entity once this one is gone. */
    readonly id: number;
    /** Always "virtualEntity". */
    readonly kind: "virtualEntity";
    /** A model hash kept on the server, 0 by default; clients never get it. Assigning takes a name (hashed as varion.hash) or a hash; 0, an empty name or another type throws. Players who have the entity streamed in keep it. */
    get model(): number;
    set model(value: number | string);
    /** Always null: the server gives a virtual entity no owner, and setNetOwner does not change it. */
    readonly netOwner: Player | null;
    /** Always false: the server keeps no owner for a virtual entity, and setNetOwner and resetNetOwner do not change it. */
    readonly netOwnershipDisabled: boolean;
    /** Its position. Assigning moves it on the server and for the players who have it streamed in; a non-finite component throws a TypeError, a destroyed entity throws, and a component beyond 100000 m is ignored by the server. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Does nothing and sends nothing: the server gives a virtual entity no owner. */
    resetNetOwner(disableMigration?: boolean): void;
    /** Rotation in degrees, data for client scripts (a virtual entity has no GTA entity). Assigning sends it to the players who have it streamed in; a non-finite component becomes 0, one beyond 36000 is ignored by the server, and a destroyed entity throws. */
    get rot(): Vector3;
    set rot(value: Vector3Like);
    /** The same as rot. */
    get rotation(): Vector3;
    set rotation(value: Vector3Like);
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta>): void;
    /** Changes nothing and sends nothing: the server gives a virtual entity no owner. Throws an Error for a destroyed entity and a TypeError for a player who is not connected. */
    setNetOwner(player: Player, disableMigration?: boolean): void;
    /** Clients receive the value when they stream in the entity. Fires `streamSyncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setStreamSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVirtualEntityStreamSyncedMeta, K>): void;
    setStreamSyncedMeta(values: CustomMetaValues<ICustomVirtualEntityStreamSyncedMeta>): void;
    /** Another name for `setStreamSyncedMeta`. */
    setStreamSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomVirtualEntityStreamSyncedMeta, K>): void;
    setStreamSyncedMetaData(values: CustomMetaValues<ICustomVirtualEntityStreamSyncedMeta>): void;
    /** Sends the value to all connected clients. Fires `syncedMetaChange` when the value changes. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. Check `valid` before writing. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Another name for `setSyncedMeta`. */
    setSyncedMetaData<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMetaData(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Always true for a virtual entity: it does not tell whether any player has it streamed in. */
    readonly streamed: boolean;
    /** Its streaming distance in metres as created: 1 up to its group's maxStreamingDistance, 1 when not given. A player whose dimension sees it streams it within that 3D distance, up to the group's per-player limit. */
    readonly streamingDistance: number;
    /** Always 0 for a virtual entity: no state update carries one. */
    readonly timestamp: number;
    /** BaseObjectType.VirtualEntity (20). */
    readonly type: number;
    /** False from destroy() on and once the server removed it (its group destroyed, its resource stopped); true again if the server refused the removal. */
    readonly valid: boolean;
    /** A flag client scripts read (visible there), true by default; a virtual entity has nothing to show or hide. A change reaches the players who have it streamed in at once, and later ones when they stream it in. A destroyed entity throws. */
    visible: boolean;
}

export class VirtualEntityGroup {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every valid virtual entity group of every resource; a new array on each read. */
    static readonly all: VirtualEntityGroup[];
    /** How many groups VirtualEntityGroup.all holds now. */
    static readonly count: number;
    /** The group with that id while it is valid; null for none. */
    static getByID(id: number): VirtualEntityGroup | null;
    /** Removes the key: true, and metaChange fires with the value undefined; false when it was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key on the server and all connected clients. Fires `syncedMetaChange` with `undefined` and returns `true`. Returns `false` for a missing key. */
    deleteSyncedMeta(key: string): boolean;
    /** Await the result. Concurrent calls share a promise. `true` confirms removal of the group and all its members. On refusal, the result is `false` and the group becomes valid again, so you can retry. An already removed group returns `false`. */
    destroy(): Promise<boolean>;
    /** The value setMeta stored under the key; undefined for none. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K>;
    /** The keys setMeta stored, as getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys setMeta stored, as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** Returns the server value for the key or `undefined` if absent. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored. */
    getSyncedMetaKeys(): string[];
    /** Whether setMeta stored a value under the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key. */
    hasSyncedMeta(key: string): boolean;
    /** Its group id from the server; ids are not reused while the server runs. Read-only: assigning changes nothing (a TypeError in strict mode). */
    readonly id: number;
    /** Always "virtualEntityGroup". */
    readonly kind: "virtualEntityGroup";
    /** How many of its entities one player streams at most: the number asked for at creation (truncated, 1 when not given), kept to 1–512, the server's cap per group; by default a player streams at most 1024 virtual entities over all groups. */
    readonly maxEntitiesInStream: number;
    /** The largest streaming distance of its entities in metres: 1..20000, truncated, 20000 by default; createVirtualEntity caps an entity's distance by it. */
    readonly maxStreamingDistance: number;
    /** Stores the value under the key in this host's own metadata, which no client sees; an object sets each of its keys. metaChange fires when a value changes. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta>): void;
    /** Sends each changed key to all connected clients and fires `syncedMetaChange`. Clients joining later receive current values. Use `setMeta` for server-only data. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.VirtualEntityGroup (21). */
    readonly type: number;
    /** False for the group and its members while `destroy()` is pending. A refusal restores them. After removal the flag stays false. */
    readonly valid: boolean;
}

export class VoiceChannel {
    /** Creates a channel for this resource. A spatial channel uses 50 m for missing, non-finite or ≤ 0.01 m ranges and clamps other values to 1–10000 m. Non-spatial channels have unlimited range (`maxDistance = 0`). Add members with `addPlayer`. Stopping the resource removes the channel. */
    constructor(isSpatial?: boolean, maxDistance?: number);
    /** Every live voice channel, of any resource; a new array on each read. */
    static readonly all: VoiceChannel[];
    /** How many live voice channels there are. */
    static readonly count: number;
    /** The live channel with this id (of any resource), or null. */
    static getByID(id: number): VoiceChannel | null;
    /** Adds a connected player by object or ID (1–65534). Ignores unknown IDs, duplicates and players already in 32 channels. A disconnected player object throws `Invalid base object`. Check `channel.valid` first. A destroyed channel throws `Invalid base object`. */
    addPlayer(player: Player | number): void;
    /** Removes a key of its own metadata; false when it was not set. metaChange fires with value undefined. */
    deleteMeta(key: string): boolean;
    /** Removes a key setSyncedMeta set; false when it was not set. syncedMetaChange fires with value undefined. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes the object and fires `baseObjectRemove`. Guard the call with `if (object.valid) object.destroy()`. After removal only `id` and `valid` remain readable. Other accesses, including another `destroy()`, throw `Invalid base object`. */
    destroy(): void;
    /** Filter hash (0 disables filtering). Assign a hash or a name such as `walkietalkie`, `phone` or `underwater`. A client’s custom filter of that name takes precedence. Check `channel.valid` first. A destroyed channel throws `Invalid base object`. */
    get filter(): number;
    set filter(value: number | string);
    /** A value of its own metadata; undefined when unset. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomVoiceChannelMeta, K>;
    /** Another name for getMetaKeys. */
    getMetaDataKeys(): string[];
    /** The keys of its own metadata. */
    getMetaKeys(): string[];
    /** A value set by setSyncedMeta; undefined when unset. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta set. */
    getSyncedMetaKeys(): string[];
    /** Whether its own metadata has the key. */
    hasMeta(key: string): boolean;
    /** Whether the player (or id) is a member. */
    hasPlayer(player: Player | number): boolean;
    /** Whether setSyncedMeta set the key. */
    hasSyncedMeta(key: string): boolean;
    /** A number from 1, unique while the host runs; channels of every resource share the counter. Read-only: assigning changes nothing (a TypeError in strict mode). */
    readonly id: number;
    /** The same as hasPlayer. */
    isPlayerInChannel(player: Player | number): boolean;
    /** Whether the member is muted in this channel. */
    isPlayerMuted(player: Player | number): boolean;
    /** True when members hear each other only within maxDistance and in the same dimension; false: every member hears all. */
    readonly isSpatial: boolean;
    /** Always "voiceChannel". */
    readonly kind: "voiceChannel";
    /** Metres within which members of a spatial channel hear each other, as the server keeps it: 1–10000 (a smaller positive value reads 1, a larger one 10000), 50 when not given or not above 0.01; 0 for a non-spatial one. */
    readonly maxDistance: number;
    /** Mutes a member in this channel. Pass `false` to unmute. Has no effect for non-members. Check `channel.valid` first. A destroyed channel throws `Invalid base object`. */
    mutePlayer(player: Player | number, muted?: boolean): void;
    /** How many members the channel has. */
    readonly playerCount: number;
    /** The connected members; a new array on each read. */
    readonly players: Player[];
    /** Highest priority wins when two players share multiple channels. Ties favour non-spatial channels, then lower IDs. Values are truncated to integers. Check `channel.valid` first. A destroyed channel throws `Invalid base object`. */
    priority: number;
    /** Removes a member and clears their mute. Has no effect for non-members. Check `channel.valid` first. A destroyed channel throws `Invalid base object`. */
    removePlayer(player: Player | number): void;
    /** The same as assigning filter. */
    setFilter(filter: number | string): void;
    /** This host's own data on the channel; metaChange fires on a change (not for the same value). */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomVoiceChannelMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomVoiceChannelMeta>): void;
    /** Kept on this host only: no client receives it (a voice channel has no metadata path to clients); syncedMetaChange fires here and an object sets each of its keys. Key 1–1024 UTF-8 bytes, value up to 512 KiB as JSON; throws for a value that cannot be sent. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** BaseObjectType.VoiceChannel (6). */
    readonly type: number;
    /** Restores a member’s voice in this channel. Has no effect for non-members. Check `channel.valid` first. A destroyed channel throws `Invalid base object`. */
    unmutePlayer(player: Player | number): void;
    /** False once destroyed (destroy, or its resource stopped). */
    readonly valid: boolean;
}

export const VoiceConnectionState: {
    readonly Connected: 2;
    readonly Connecting: 1;
    readonly Disconnected: 0;
};

export const WeaponModelInfo: {
    /** A weapon of the built-in GTA catalog by hash or name (hashed): its model, ammo type and model, the online maximum ammo by skill, and damage type. Throws Error for a weapon the catalog lacks. */
    get(weapon: number | string): { readonly hash: number; readonly name: string; readonly model: string; readonly modelHash: number; readonly ammoTypeHash: number; readonly ammoType: string; readonly ammoModelName: string; readonly ammoModelHash: number; readonly defaultMaxAmmoMp: number; readonly skillAbove50MaxAmmoMp: number; readonly maxSkillMaxAmmoMp: number; readonly bonusMaxAmmoMp: number; readonly damageType: string };
};

export const WeatherType: {
    readonly "0": "ExtraSunny";
    readonly "1": "Clear";
    readonly "10": "Snow";
    readonly "11": "Blizzard";
    readonly "12": "Snowlight";
    readonly "13": "Xmas";
    readonly "14": "Halloween";
    readonly "2": "Clouds";
    readonly "3": "Smog";
    readonly "4": "Foggy";
    readonly "5": "Overcast";
    readonly "6": "Rain";
    readonly "7": "Thunder";
    readonly "8": "Clearing";
    readonly "9": "Neutral";
    readonly Blizzard: 11;
    readonly Clear: 1;
    readonly Clearing: 8;
    readonly Clouds: 2;
    readonly ExtraSunny: 0;
    readonly Foggy: 4;
    readonly Halloween: 14;
    readonly Neutral: 9;
    readonly Overcast: 5;
    readonly Rain: 6;
    readonly Smog: 3;
    readonly Snow: 10;
    readonly Snowlight: 12;
    readonly Thunder: 7;
    readonly Xmas: 13;
};

export const WindowTint: {
    readonly "0": "None";
    readonly "1": "PureBlack";
    readonly "2": "DarkSmoke";
    readonly "3": "LightSmoke";
    readonly "4": "Stock";
    readonly "5": "Limo";
    readonly "6": "Green";
    readonly DarkSmoke: 2;
    readonly Green: 6;
    readonly LightSmoke: 3;
    readonly Limo: 5;
    readonly None: 0;
    readonly PureBlack: 1;
    readonly Stock: 4;
};

export class WorldObject {
    /** Instances are created by the VARION runtime and cannot be constructed directly. */
    private constructor();
    /** Every valid object with a place in the world: players, old-path vehicles, peds, objects and virtual entities, blips, markers, colshapes, checkpoints, text labels, then native vehicles and NPCs. No voice channels or virtual entity groups. A new array on each read. */
    static readonly all: WorldObject[];
    /** How many objects WorldObject.all holds now. */
    static readonly count: number;
    /** BaseObject.getByID, but only a WorldObject: with a type, a voice channel or a virtual entity group reads null; with an id alone, the player, old-path entity or native vehicle or NPC of that id. Null for none. */
    static getByID(type: number, id: number): WorldObject | null;
    static getByID(id: number): WorldObject | null;
    /** Removes the key from this host's own metadata: true, and metaChange fires with the value undefined; false when the key was not there. */
    deleteMeta(key: string): boolean;
    /** Removes the key and notifies recipients. Fires `syncedMetaChange` with `undefined` and returns `true`. Returns `false` if absent. Check `valid` before access. */
    deleteSyncedMeta(key: string): boolean;
    /** The dimension it is in (0 by default); assigning moves it there. Old-path entities take a 32-bit integer (else a RangeError; the fraction is dropped) and lose their owner, a vehicle its occupants too; native ones go through setDimension; blips, markers and colshapes truncate the value. */
    dimension: number;
    /** The value setMeta stored under the key, undefined for none: this host's own metadata, which no client sees. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectMeta, K>;
    /** The keys of this host's own metadata (setMeta); getMetaKeys returns the same. */
    getMetaDataKeys(): string[];
    /** The keys of this host's own metadata (setMeta), as getMetaDataKeys. */
    getMetaKeys(): string[];
    /** The value setSyncedMeta stored under the key, as the script set it (an entity stays that entity); undefined for none. On a player or old-path entity a change a C# resource made arrives through the server, its entity references turned into this host's objects. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomBaseObjectSyncedMeta, K>;
    /** The keys setSyncedMeta stored, as this host keeps them. */
    getSyncedMetaKeys(): string[];
    /** Whether this host's own metadata (setMeta) holds the key. */
    hasMeta(key: string): boolean;
    /** Whether setSyncedMeta stored a value under the key, as this host keeps them. */
    hasSyncedMeta(key: string): boolean;
    /** Players, vehicles, NPCs and objects never share a number, and a removed one's number may be given again; native vehicles and NPCs have theirs from 65536. Blips, markers, colshapes, checkpoints and text labels share a counter of their own, voice channels another. */
    readonly id: number;
    /** Its kind by name; native vehicles and NPCs read "vehicle" and "ped". "entity" only while the server has not named an entity's kind yet. */
    readonly kind: "player" | "vehicle" | "ped" | "object" | "virtualEntity" | "blip" | "marker" | "colshape" | "checkpoint" | "textlabel" | "voiceChannel" | "virtualEntityGroup" | "entity";
    /** Moves native entities through their owner. Players and legacy entities reject non-finite values (`TypeError`) and coordinates beyond ±100000 m (`RangeError`). Blips, markers and colshapes move immediately and treat non-finite values as zero. */
    get pos(): Vector3;
    set pos(value: Vector3Like);
    /** Stores a value under the key in this host's own metadata, which no client sees; an object alone sets each of its keys. metaChange fires unless the value is the same (Object.is); the key is turned into a string. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectMeta, K>): void;
    setMeta(values: CustomMetaValues<ICustomBaseObjectMeta>): void;
    /** Sends changes to clients that receive this object and fires `syncedMetaChange`. Use `setMeta` for server-only data. Use a key of 1–1024 UTF-8 bytes and a JSON value up to 512 KiB. Invalid sizes throw `RangeError` and unsupported values throw `TypeError`. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomBaseObjectSyncedMeta, K>): void;
    setSyncedMeta(values: CustomMetaValues<ICustomBaseObjectSyncedMeta>): void;
    /** Its BaseObjectType: Player 0, Vehicle 1, Ped 2, Object 3, Blip 4, VoiceChannel 6, Colshape 7, Checkpoint 8, VirtualEntity 20, VirtualEntityGroup 21, Marker 22, TextLabel 23; -1 while the server has not named an entity's kind. */
    readonly type: number;
    /** Check this flag before using an object. Removal sets it to `false`. For asynchronous removal, wait for `destroy()` to finish. A refusal can make the object valid again. */
    readonly valid: boolean;
}

export const WorldPropState: {
    readonly Deleted: 2;
};

export const WorldStateKind: {
    readonly BrokenGlass: 2;
    readonly Door: 1;
    readonly Glass: 2;
    readonly Prop: 3;
};

export const console: {
    /** Adds a command to the players' F8 console: it is offered while a player types and runs here, with the player and what he typed after the name. A string the handler returns (or resolves with) is printed under the command. A command for "developer" runs only for a player whose consoleAccess is "developer". The command goes with its resource. */
    addCommand(options: string | ConsoleCommandOptions, handler: (player: Player, ...args: string[]) => string | void | Promise<string | void>): void;
    /** Takes a command of this resource out of the console; false when there is none by that name. */
    removeCommand(name: string): boolean;
};

export const worldObjects: {
    /** The map objects players moved or broke (a bin, a traffic light, a hydrant) within the radius of a point in a dimension that have a network object now or a memory (server.toml worldObjectMemory): model (0 until its owner's client named it), placement (where the map has it), fragment (-1: the whole object), position, rotation (degrees), broken, live (someone networks it now; owner: that player's id), remembered, pinned, changedAt and nearAt (server ms). */
    list(position: Vector3Like, radius?: number, dimension?: number): Promise<{ model: number; placement: Vector3Like; fragment: number; dimension: number; position: Vector3Like; rotation: Vector3Like; broken: boolean; live: boolean; remembered: boolean; pinned: boolean; owner: number | null; changedAt: number; nearAt: number }[]>;
    /** The term as server.toml worldObjectMemory names it: "30s", "5m", "2h", "restart" or "off". */
    memory(): Promise<string>;
    /** Their memories are kept for good (until reset), whatever the term -- also with worldObjectMemory = "off" for what they say from now on. How many. */
    pin(position: Vector3Like, radius?: number, dimension?: number): Promise<number>;
    /** Their memories are forgotten at once: whoever comes later sees the map's placement; a player who sees one now keeps seeing it as it is until its GTA streams it out. A live one stays its map object's. How many. */
    reset(position: Vector3Like, radius?: number, dimension?: number): Promise<number>;
    /** Their memories are forgotten by the term again. How many. */
    unpin(position: Vector3Like, radius?: number, dimension?: number): Promise<number>;
};

/** Every event name the runtime emits. */
export type VarionEventName =
    | "anyResourceError"
    | "anyResourceStart"
    | "anyResourceStop"
    | "baseObjectCreate"
    | "baseObjectRemove"
    | "clientDeleteObject"
    | "clientRequestObject"
    | "connectionQueueAdd"
    | "connectionQueueRemove"
    | "consoleCommand"
    | "entityCreating"
    | "entityEnterColshape"
    | "entityLeaveColshape"
    | "entityModelMissing"
    | "entityStreamIn"
    | "entityStreamOut"
    | "explosion"
    | "givePedScriptedTask"
    | "globalMetaChange"
    | "globalSyncedMetaChange"
    | "localMetaChange"
    | "metaChange"
    | "nativeVehicleCreated"
    | "nativeVehicleOwnerChanged"
    | "nativeVehicleRemoved"
    | "netOwnerChange"
    | "pedDamage"
    | "pedDeath"
    | "pedHeal"
    | "playerAnimationChange"
    | "playerChangeVehicleSeat"
    | "playerChangedNativeVehicleSeat"
    | "playerChangedVehicleSeat"
    | "playerConnect"
    | "playerConnectDenied"
    | "playerDamage"
    | "playerDeath"
    | "playerDimensionChange"
    | "playerDisconnect"
    | "playerEnterVehicle"
    | "playerEnteredNativeVehicle"
    | "playerEnteredVehicle"
    | "playerEnteringVehicle"
    | "playerHeal"
    | "playerInteriorChange"
    | "playerLeaveVehicle"
    | "playerLeavingVehicle"
    | "playerLeftNativeVehicle"
    | "playerLeftVehicle"
    | "playerReady"
    | "playerRequestControl"
    | "playerSpawn"
    | "playerWeaponChange"
    | "removeEntity"
    | "requestSyncedScene"
    | "resourceError"
    | "resourceStart"
    | "resourceStop"
    | "serverStarted"
    | "startFire"
    | "startProjectile"
    | "startSyncedScene"
    | "stopSyncedScene"
    | "streamSyncedMetaChange"
    | "syncedMetaChange"
    | "updateSyncedScene"
    | "vehicleAttach"
    | "vehicleDamage"
    | "vehicleDestroy"
    | "vehicleDetach"
    | "vehicleHorn"
    | "vehicleSiren"
    | "voiceConnection"
    | "weaponDamage"
    | (string & {});

/** Handler parameters of the documented events. */
export interface VarionEvents {
    /** A resource threw an uncaught error or failed to start. Loaded JS resources hear it after the resource's own resourceError handlers. */
    anyResourceError(resourceName: string): void;
    /** The resource has started. All running JS resources receive its name, including the resource that just started if it uses JS. This event also covers C#, client-only and asset resources. */
    anyResourceStart(resourceName: string): void;
    /** For JS resources this follows `resourceStop`. The stopping resource still has `started = true`. The server then resets the flag and clears timers and handlers. Client-only and asset resources may skip this notification at server shutdown. */
    anyResourceStop(resourceName: string): void;
    /** A base object appeared. Also a native vehicle (just before nativeVehicleCreated) and an NPC createNativePed made (as the call resolves). */
    baseObjectCreate(baseObject: BaseObject | NativeVehicle | NativePed): void;
    /** A base object went; it is still readable in the handler. Also a native vehicle (just before nativeVehicleRemoved) and an NPC createNativePed made, once the host learns it is gone (destroyNativePed, the mirror or fetch()). */
    baseObjectRemove(baseObject: BaseObject | NativeVehicle | NativePed): void;
    /** The server received removal of a networked object from its owner. The second argument carries its netId, model and last position. This event can also occur when the client removes an object rejected by entity lockdown. Return false synchronously to keep it when another client still holds a copy. With no other copy, or no answer within one second, the object is removed. */
    clientDeleteObject(player: Player, object: { readonly netId: number; readonly model: number; readonly pos: Vector3 }): boolean | void;
    /** A client created a networked object, including a door or pickup. Return false synchronously to cancel creation. entityCreating still follows when this handler returns false. */
    clientRequestObject(player: Player, model: number, pos: Vector3): boolean | void;
    /** A client joined the queue. If `info.isAccepted` is false, decide with `info.accept()` or `info.decline(reason)`. An approved client can wait for a free slot even with `connectionQueue = false`. */
    connectionQueueAdd(info: ConnectionInfo): void;
    /** The client left the queue. `info.isAccepted` records approval. Use `playerConnect` to confirm entry. After the handlers return, `info.valid` becomes false. */
    connectionQueueRemove(info: ConnectionInfo): void;
    /** A server console command. The name is lowercased and double quotes group arguments. Fires before built-in resource commands run. */
    consoleCommand(name: string, ...args: string[]): void;
    /** A client created a networked vehicle, ped or object. entityType is 0 for a car, 5 for an object and 6 for a ped. Return false synchronously to cancel creation; the server removes the entity on its owner too. With no verdict within 1 s it goes through. Entity lockdown can reject creation before this event. */
    entityCreating(entity: EntityCreatingInfo): boolean | void;
    /** An entity entered a colshape or checkpoint. Both default to playersOnly false. Set playersOnly to true to track players only. */
    entityEnterColshape(colshape: Colshape | Checkpoint, entity: Player | Vehicle | NativeVehicle | Ped | NativePed | Object): void;
    /** An entity left a colshape or checkpoint. A player who disconnects inside leaves before playerDisconnect. Destroying the colshape or checkpoint emits this event for its occupants while the area is still valid. Destroying a Vehicle, Ped or Object inside does not emit this event. */
    entityLeaveColshape(colshape: Colshape | Checkpoint, entity: Player | Vehicle | NativeVehicle | Ped | NativePed | Object): void;
    /** GTA on the reporting player cannot show the entity model. reason is not-in-game, wrong-type or not-loaded (the model did not load within 15 s). The server emits it once per player, entity instance and model. Stream-in of the same instance does not repeat it. For the reporting player’s own model, entity and player are the same Player. The event does not change the assigned model. */
    entityModelMissing(entity: Player | Vehicle | Ped | Object, player: Player, model: number, reason: "not-in-game" | "wrong-type" | "not-loaded"): void;
    /** The client of player `playerId` now streams an entity. Ids, not objects: the entity id and its type (0 player, 1 vehicle, 2 ped, 3 object). */
    entityStreamIn(playerId: number, entityId: number, entityType: number): void;
    /** An entity leaves the stream of playerId. The handler receives the observer ID, the entity ID and its type (0 player, 1 vehicle, 2 ped, 3 object). Moving out of streaming range or changing dimension does not currently call the server handler for Vehicle, Ped or Object. */
    entityStreamOut(playerId: number, entityId: number, entityType: number): void;
    /** A client reports an explosion. type is the GTA explosion type. pos is the world position, or an offset in the entity's local coordinates when GTA attaches the explosion to it. target is the attached entity if available to scripts, otherwise null. fx is the hash reported by GTA, which can be the weapon hash. Return false synchronously to stop forwarding the explosion to other players. With no verdict within 1 s it goes through. */
    explosion(source: Player, type: number, pos: Vector3, fx: number, target: BaseObject | NativeVehicle | NativePed | null): boolean | void;
    /** A client gives a task to an NPC another client simulates. Return false (synchronously) to refuse. */
    givePedScriptedTask(source: Player, target: Ped | NativePed, taskType: number): boolean | void;
    /** A script changed `varion.setMeta` data; `value` is undefined after a delete. */
    globalMetaChange(key: string, value: any, oldValue: any): void;
    /** A script changed `varion.setSyncedMeta` data; `value` is undefined after a delete. */
    globalSyncedMetaChange(key: string, value: any, oldValue: any): void;
    /** A script changed `player.setLocalMeta` data; `value` is undefined after a delete. */
    localMetaChange(player: Player, key: string, value: any, oldValue: any): void;
    /** A script changed `entity.setMeta` data; `value` is undefined after a delete. */
    metaChange(entity: BaseObject | NativeVehicle | NativePed, key: string, value: any, oldValue: any): void;
    /** A native vehicle was registered on the server. One created by createNativeVehicle has no owner yet. A vehicle registered by a client already has an owner. */
    nativeVehicleCreated(vehicle: NativeVehicle): void;
    /** The native vehicle gained, changed or lost its network owner. owner is null when nobody simulates it, and oldOwner is null on the first assignment. vehicle.netOwner already contains the new owner. netOwnerChange comes first with the same arguments. */
    nativeVehicleOwnerChanged(vehicle: NativeVehicle, owner: Player | null, oldOwner: Player | null): void;
    /** A native vehicle was removed. Its id and model are readable in the handler. On server destroy(), valid is already false and getByID returns null. On client deletion or removal after its owner leaves, the vehicle can still be valid during the handler. After removal, getByID returns null. */
    nativeVehicleRemoved(vehicle: NativeVehicle): void;
    /** The network owner changed. oldOwner is null on the first assignment, and owner is null when the entity has no owner. The entity already reports its new owner. For NativeVehicle, this comes before nativeVehicleOwnerChanged. */
    netOwnerChange(entity: Entity | NativeVehicle | NativePed, owner: Player | null, oldOwner: Player | null): void;
    /** An accepted hit damaged a Ped. Peds created through createPed start protected against damage in GTA. In the handler, ped.health and ped.armour are already updated. healthDamage and armourDamage are the amounts deducted, including all remaining health on a lethal hit. Use weaponDamage to cancel the hit. */
    pedDamage(ped: Ped, attacker: Player, healthDamage: number, armourDamage: number, weaponHash: number): void;
    /** An accepted hit killed a Ped. The event follows pedDamage and ped.health is already 0. Use weaponDamage to cancel the hit. */
    pedDeath(ped: Ped, killer: Player, weaponHash: number): void;
    /** An NPC of the old path got health or armour back, a script's ped.health or ped.armour too: told after the change, to every resource. It cannot be cancelled. */
    pedHeal(ped: Ped, oldHealth: number, newHealth: number, oldArmour: number, newArmour: number): void;
    /** The animation the player plays changed: hashes of the old and new dictionary and name. */
    playerAnimationChange(player: Player, oldAnimDict: number, newAnimDict: number, oldAnimName: number, newAnimName: number): void;
    /** Seats: 1 = driver, 2 = front passenger, 3-4 = rear. */
    playerChangedNativeVehicleSeat(player: Player, vehicle: NativeVehicle, oldSeat: number, newSeat: number): void;
    /** Seats: 1 = driver, 2 = front passenger, 3-4 = rear. Also for a native vehicle, before playerChangedNativeVehicleSeat. */
    playerChangedVehicleSeat(player: Player, vehicle: Vehicle | NativeVehicle, oldSeat: number, newSeat: number): void;
    /** For Vehicle, before playerChangedVehicleSeat. The arguments include the vehicle ID and GTA seat indexes (-1 = driver, 0 = front passenger). */
    playerChangeVehicleSeat(player: Player, vehicleId: number, oldSeat: number, newSeat: number): void;
    /** The server accepted the player. `name` matches `player.name`. Spawn the character in `playerReady`. */
    playerConnect(player: Player, name: string): void;
    /** The server rejected the connection during client checks. `reason` is a ConnectDeniedReason. `cdnUrl` is an empty string. `discordId` is an empty string too. Calling `info.decline()` in the queue triggers `connectionQueueRemove`. */
    playerConnectDenied(reason: number, name: string, ip: string, passwordHash: string, isDebug: boolean, branch: string, clientBuild: number, cdnUrl: string, discordId: string): void;
    /** The player lost health or armour. `attacker` is null when the server does not know who did it. */
    playerDamage(player: Player, attacker: Player | null, healthDamage: number, armourDamage: number, weaponHash: number): void;
    /** `killer` is null when nobody killed the player. */
    playerDeath(victim: Player, killer: Player | null, weaponHash: number): void;
    /** The player moved to another dimension. */
    playerDimensionChange(player: Player, oldDimension: number, newDimension: number): void;
    /** The player disconnected. `reason` is the disconnect reason. The `player` object is still valid during the handler. */
    playerDisconnect(player: Player, reason: string): void;
    /** From the player's own native tree (CPedGameStateDataNode). Seats as that node holds them: 1 = driver, 2 = front passenger, 3-4 = rear. */
    playerEnteredNativeVehicle(player: Player, vehicle: NativeVehicle, seat: number): void;
    /** Seats: 1 = driver, 2 = front passenger, 3-4 = rear. Also for a native vehicle, before playerEnteredNativeVehicle; player.vehicle and seat already read the new ones. */
    playerEnteredVehicle(player: Player, vehicle: Vehicle | NativeVehicle, seat: number): void;
    /** The player started getting into a Vehicle. Seats: 1 = driver, 2 = front passenger, 3-4 = rear. For NativeVehicle, seat is 0 and the event can also fire on exit. Use playerEnteredVehicle to confirm entry. */
    playerEnteringVehicle(player: Player, vehicle: Vehicle | NativeVehicle, seat: number): void;
    /** For Vehicle, before playerEnteredVehicle. The arguments include the vehicle ID and GTA seat index (-1 = driver, 0 = front passenger). */
    playerEnterVehicle(player: Player, vehicleId: number, seat: number): void;
    /** Health or armour went up. */
    playerHeal(player: Player, oldHealth: number, newHealth: number, oldArmour: number, newArmour: number): void;
    /** Interior ids from GTA; 0 is outside. A player starts outside: one who joins in an interior gets it from 0. */
    playerInteriorChange(player: Player, oldInterior: number, newInterior: number): void;
    /** For Vehicle, before playerLeftVehicle. The arguments include the vehicle ID and GTA seat index (-1 = driver, 0 = front passenger). */
    playerLeaveVehicle(player: Player, vehicleId: number, seat: number): void;
    /** The client reports an exit animation from a confirmed Vehicle seat (1 = driver). The player can cancel the animation. Wait for playerLeftVehicle to confirm exit. Excludes NativeVehicle. */
    playerLeavingVehicle(player: Player, vehicle: Vehicle, seat: number): void;
    /** Seats: 1 = driver, 2 = front passenger, 3-4 = rear. When an occupied vehicle is removed, vehicle.valid is already false and this event runs before nativeVehicleRemoved. Skipped when the player leaves the server. */
    playerLeftNativeVehicle(player: Player, vehicle: NativeVehicle, seat: number): void;
    /** Seats: 1 = driver, 2 = front passenger, 3-4 = rear. Also for a native vehicle, before playerLeftNativeVehicle; not for a player who left the server. */
    playerLeftVehicle(player: Player, vehicle: Vehicle | NativeVehicle, seat: number): void;
    playerReady(player: Player): void;
    /** A client asks to control an entity another client simulates. Return false (synchronously) to refuse. */
    playerRequestControl(player: Player, target: BaseObject | NativeVehicle | NativePed): boolean | void;
    /** The server carried out `player.spawn`: position, model and health already read the new values. Before the client shows the character. */
    playerSpawn(player: Player): void;
    /** The player switched weapons. `newWeapon` is the selected weapon hash; fists use `weapon_unarmed`. After `giveWeapon` equips a weapon, `oldWeapon` can equal `newWeapon`. */
    playerWeaponChange(player: Player, oldWeapon: number, newWeapon: number): void;
    /** An entity was removed. This event comes before baseObjectRemove. Its id is readable even when valid is already false. A NativeVehicle deleted by its client can still be valid in the handler. */
    removeEntity(entity: BaseObject | NativeVehicle | NativePed): void;
    /** Checks a network scene request from a client. Every registered handler must return true synchronously. Engine checks still apply with no handlers. */
    requestSyncedScene(source: Player, sceneId: number): boolean | void;
    /** An error in this resource. Other thrown values are wrapped in Error. File and line come from the stack when available; line can be 0. A throw in a resourceError handler is only logged. */
    resourceError(error: Error, file: string, line: number, stack: string): void;
    /** Initializes this JS resource after its code loads. `errored` and `Resource.current.started` are both `false`. Startup waits up to 30 seconds for returned promises. A thrown error, rejection or timeout fails startup. `anyResourceStart` confirms success. */
    resourceStart(errored: boolean): void;
    resourceStop(): void;
    /** Fires after the configured server-side JavaScript resources have been given a chance to start and again after recovery of the JavaScript host. Client-only and asset resources can start later. */
    serverStarted(): void;
    /** A client reports fires. Each entry has pos and weapon. weapon is 0 when GTA supplies no weapon hash, for example for a script fire. Return false synchronously to stop forwarding the fires to other players. With no verdict within 1 s they go through. */
    startFire(source: Player, fires: IFireInfo[]): boolean | void;
    /** A client fired a projectile, such as a rocket or grenade, for delivery to other players. The server calls this handler only when the projectile has at least one eligible recipient. Return false synchronously to stop forwarding it. */
    startProjectile(player: Player, pos: Vector3, dir: Vector3, ammoHash: number, weaponHash: number): boolean | void;
    /** Checks a network scene start. The engine can reject the start before this handler runs while GTA still plays the scene on the sender. Every registered handler must return true synchronously. Engine checks still apply with no handlers. `entity` is null for actors unknown to the script. */
    startSyncedScene(source: Player, sceneId: number, pos: Vector3, rot: Vector3, animDictHash: number, entities: { entity: BaseObject | NativeVehicle | NativePed | null; animHash: number }[]): boolean | void;
    /** Checks a request to stop a network scene. Every registered handler must return true synchronously. Engine checks still apply with no handlers. */
    stopSyncedScene(source: Player, sceneId: number): boolean | void;
    /** A script changed `entity.setStreamSyncedMeta` data. `value` is undefined after a delete. When a client streams a vehicle again, it can read the current value via `getStreamSyncedMeta`. The client event does not replay missed changes. */
    streamSyncedMetaChange(entity: BaseObject | NativeVehicle | NativePed, key: string, value: any, oldValue: any): void;
    /** A script changed `entity.setSyncedMeta` data. `value` is undefined after a delete. A client reads a `Vehicle` key while it streams the vehicle. Use `varion.setSyncedMeta` for global data. */
    syncedMetaChange(entity: BaseObject | NativeVehicle | NativePed, key: string, value: any, oldValue: any): void;
    /** Checks a network update to the scene's playback rate. Every registered handler must return true synchronously. Engine checks still apply with no handlers. */
    updateSyncedScene(source: Player, rate: number, sceneId: number): boolean | void;
    /** One vehicle was attached to another. vehicle is the towing vehicle; attachedVehicle is the one attached to it. */
    vehicleAttach(vehicle: Vehicle | NativeVehicle, attachedVehicle: Vehicle | NativeVehicle): void;
    /** A vehicle lost health. For a Vehicle synced by its owner, additionalBodyDamage repeats bodyDamage, attacker is null and weaponHash is 0. For a NativeVehicle, additionalBodyDamage is the drop in entity health, separate from bodyDamage; attacker and weaponHash come from the damage report when available. */
    vehicleDamage(vehicle: Vehicle | NativeVehicle, attacker: BaseObject | null, bodyDamage: number, additionalBodyDamage: number, engineDamage: number, petrolTankDamage: number, weaponHash: number): void;
    /** A vehicle of the old path was wrecked: the server's state turned destroyed (vehicle.destroyed, its owner's GTA reporting engine health -4000 or body health 0). The vehicle is still there; removing it is the script's call. Once per wreck, again after a repair; not for a vehicle already wrecked when the server first reports it, nor for a removal (removeEntity). */
    vehicleDestroy(vehicle: Vehicle): void;
    /** One vehicle was detached from another. vehicle is the towing vehicle; detachedVehicle is the one detached from it. */
    vehicleDetach(vehicle: Vehicle | NativeVehicle, detachedVehicle: Vehicle | NativeVehicle): void;
    /** A driver pressed or released the horn in a Vehicle. state is true while pressed. Return false synchronously to block relaying the horn to other players. */
    vehicleHorn(vehicle: Vehicle, player: Player, state: boolean): boolean | void;
    /** A Vehicle or NativeVehicle turned its siren on or off. state is true when the siren is on. */
    vehicleSiren(vehicle: Vehicle | NativeVehicle, state: boolean): void;
    /** When the JavaScript resource host is ready, the server emits VoiceConnectionState.Connected (2). On graceful shutdown after that, it emits VoiceConnectionState.Disconnected (0) before resourceStop. Close connections and files in resourceStop. */
    voiceConnection(state: number): void;
    /** The server received a weapon hit. Return false synchronously to cancel it or a number to set its damage. With no verdict within 1 s a hit on a player, a native vehicle or a native NPC goes through and a hit on a Ped from createPed is cancelled. source and sourceEntity are the same Player. target can be null for a reported hit on an entity scripts do not know. A hit applied locally in GTA can occur without this event. shot contains the measured distance to the target and whether GTA reported a bullet. If so, it also contains the bullet age and distances from shooter to bullet start and target to bullet path. */
    weaponDamage(source: Player, target: Player | Ped | NativeVehicle | NativePed | null, weaponHash: number, damage: number, offset: Vector3, bodyPart: number, sourceEntity: Player, shot: WeaponDamageShot | null): number | boolean | void;
}

declare const varion: {
    /** Lets clients read this key of the resource's [config]; a key the config does not have is refused (logged). Throws outside a resource's code, and TypeError for an empty key, one over 256 bytes or with control characters. */
    addClientConfigKey(key: string): void;
    AmmoSpecialType: typeof AmmoSpecialType;
    AreaBlip: typeof AreaBlip;
    AudioCategories: typeof AudioCategories;
    BaseObject: typeof BaseObject;
    BaseObjectFilterType: typeof BaseObjectFilterType;
    BaseObjectType: typeof BaseObjectType;
    Benefit: typeof Benefit;
    Blip: typeof Blip;
    BlipColor: typeof BlipColor;
    BlipSprite: typeof BlipSprite;
    BlipType: typeof BlipType;
    BodyPart: typeof BodyPart;
    /** The engine's release channel, such as "rc". */
    readonly branch: string;
    Checkpoint: typeof Checkpoint;
    CheckpointType: typeof CheckpointType;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, a Timer's id); an unknown number does nothing. A handle of Node's own timers is cleared as Node clears it. */
    clearEveryTick(id: number): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, a Timer's id); an unknown number does nothing. A handle of Node's own timers is cleared as Node clears it. */
    clearInterval(id: number): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, a Timer's id); an unknown number does nothing. A handle of Node's own timers is cleared as Node clears it. */
    clearNextTick(id: number): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, a Timer's id); an unknown number does nothing. A handle of Node's own timers is cleared as Node clears it. */
    clearTimeout(id: number): void;
    /** Removes the timer of that number, whichever kind it is (setTimeout, setInterval, everyTick, nextTick, a Timer's id); an unknown number does nothing. A handle of Node's own timers is cleared as Node clears it. */
    clearTimer(id: number): void;
    /** Removes the state a door or prop got at that place (setDoorState, setPropState); kind "door"/"prop" or 1/3, subject a model name or hash. Throws for glass (use the Rayfire calls), subject 0, a bad position or dimension. */
    clearWorldState(kind: number | string, subject: number | string, position: Vector3Like, dimension?: number): void;
    CloudAuthResult: typeof CloudAuthResult;
    Colshape: typeof Colshape;
    ColshapeBox: typeof ColshapeBox;
    ColshapeCircle: typeof ColshapeCircle;
    ColshapeCuboid: typeof ColshapeCuboid;
    ColshapeCylinder: typeof ColshapeCylinder;
    ColshapePolygon: typeof ColshapePolygon;
    ColshapeRectangle: typeof ColshapeRectangle;
    ColshapeSphere: typeof ColshapeSphere;
    ColShapeType: typeof ColShapeType;
    ConnectDeniedReason: typeof ConnectDeniedReason;
    ConnectionInfo: typeof ConnectionInfo;
    console: typeof console;
    /** An area blip of width × height metres (100 each when missing) centred on the point; color is a BlipColor, dimension 0 by default. Removed when the resource stops. */
    createAreaBlip(x: number, y: number, z: number, width: number, height: number, color?: number, dimension?: number): AreaBlip;
    /** A blip of the calling resource, removed when it stops: kind "radius" makes a RadiusBlip, "area" an AreaBlip, anything else a PointBlip. By default sprite 1, colour 0, scale 1, shortRange false and in dimension 0 (-2147483648: every dimension), and every player sees it; with global false only its targets do. */
    createBlip(options: BlipOptions): PointBlip | RadiusBlip | AreaBlip;
    /** A checkpoint: by default CheckpointType 0, radius 2 m, height 1 m, colour 255, 200, 0, 180, visible, dimension 0. It is also a colshape: entering and leaving it fire entityEnterColshape and entityLeaveColshape. */
    createCheckpoint(options: CheckpointOptions): Checkpoint;
    /** A colshape of that kind, matched without regard to case and handed to the server in lower case (a sphere by default and for an unknown kind): radius 2, half sizes 1, height 2, minZ 0, maxZ 2, dimension 0 unless given. It reports every entity kind unless playersOnly is true. */
    createColshape(options: ColshapeOptions): ColshapeSphere | ColshapeBox | ColshapeCylinder | ColshapeCircle | ColshapeRectangle | ColshapePolygon;
    /** A box centred on the point with half sizes along x, y and z in metres (1 for a missing one); dimension 0 by default. */
    createColshapeBox(x: number, y: number, z: number, halfX: number, halfY: number, halfZ: number, dimension?: number): ColshapeBox;
    /** A circle on the map: any height counts as inside. Radius in metres (2 when missing); dimension 0 by default. */
    createColshapeCircle(x: number, y: number, radius: number, dimension?: number): ColshapeCircle;
    /** A cylinder standing on the point, from z up to z + height: radius and height in metres (2 each when missing); dimension 0 by default. */
    createColshapeCylinder(x: number, y: number, z: number, radius: number, height: number, dimension?: number): ColshapeCylinder;
    /** A polygon of x, y points (objects, or a flat list of numbers) between minZ and maxZ (0 and 2 when missing); dimension 0 by default. */
    createColshapePolygon(points: ({ x: number; y: number } | number)[], minZ: number, maxZ: number, dimension?: number): ColshapePolygon;
    /** A rectangle centred on x, y with half sizes in metres (1 when missing); any height counts as inside. Unlike new ColshapeRectangle(x1, y1, x2, y2), which takes two corners. */
    createColshapeRectangle(x: number, y: number, halfX: number, halfY: number, dimension?: number): ColshapeRectangle;
    /** A sphere colshape of the calling resource, removed when it stops: entityEnterColshape and entityLeaveColshape fire for players, vehicles, peds and objects in its dimension (0 by default, -2147483648 every one), checked every colShapeTickRate ms (150 by default). */
    createColshapeSphere(x: number, y: number, z: number, radius: number, dimension?: number): ColshapeSphere;
    /** A marker of the calling resource, removed when it stops; by default type 1, scale 1, white at alpha 120 and in dimension 0 (-2147483648: every dimension). Every player in its dimension sees it, or only `target` (a player) when one is given. Clients draw it within `streamingDistance` metres of their player: 300 by default, 0 for any distance. */
    createMarker(options: MarkerOptions): Marker;
    /** An NPC on the native path: the nearest player in range that can own one creates it as its own and runs its tasks; until then it waits without an owner. When its last owner leaves with nobody in range, it waits where it was left and the next player near gets it with its health, armour, clothes and weapons, on foot and without a task: a new netId (fetch()) means a new lifetime, give it its task again. Resolves to its NativePed, null when refused. Destroyed when the resource stops. */
    createNativePed(model: number | string, pos: Vector3Like, heading?: number, dimension?: number): Promise<NativePed | null>;
    /** The nearest eligible player creates the train on the nearest track using `variation` from trains.xml (base game 0–28). The train changes owner as a unit; if its owner disconnects with nobody else in range, it disappears. Resolves to the engine (`engine.train.carriages` lists its cars) or `null` if creation fails, nobody is in range or the entity lockdown is `relaxed` or `strict`. Resource stop removes it. */
    createNativeTrain(variation: number, pos: Vector3Like, direction?: boolean, dimension?: number): Promise<NativeVehicle | null>;
    /** Creates a native vehicle through the nearest eligible player. Without an owner it waits in place, retaining state but getting a new `netId` when re-created. Pass `trailer` for custom trailers. Resolves to a NativeVehicle or `null` on refusal. Resource stop removes it. */
    createNativeVehicle(model: number | string, pos: Vector3Like, heading?: number, dimension?: number, kind?: 'trailer'): Promise<NativeVehicle | null>;
    /** An object of the old path, created without an owner in dimension 0; rot in radians, a non-finite coordinate counts as 0. A bad model throws at once; when the server creates none (its entity pool is full) the promise rejects with Error. It is removed when the resource stops. */
    createObject(model: number | string, pos: Vector3Like, rot?: Vector3Like): Promise<Object>;
    /** An NPC of the old path, created without an owner in dimension 0; rot in radians, a non-finite coordinate counts as 0. A bad model throws at once; when the server creates none (its entity pool is full) the promise rejects with Error. createNativePed makes an NPC GTA syncs. */
    createPed(model: number | string, pos: Vector3Like, rot?: Vector3Like): Promise<Ped>;
    /** A radius blip of radius metres (50 when missing) around the point; color is a BlipColor, dimension 0 by default. Removed when the resource stops. */
    createRadiusBlip(x: number, y: number, z: number, radius: number, color?: number, dimension?: number): RadiusBlip;
    /** A 3D text label at the point: by default scale 1, font 0, white, no outline, dimension 0; empty text becomes a space. Removed when the resource stops. */
    createTextLabel(options: TextLabelOptions): TextLabel;
    /** The model is a name (hashed as varion.hash) or a hash; an int32 hash is its uint32, a hash written as text ("0x705E61F2", "1885233650") that hash. 0, an empty name or another type throws. rot is in radians. Rejects when the server does not create it (its entity pool is full). */
    createVehicle(model: number | string, pos: Vector3Like, rot?: Vector3Like): Promise<Vehicle>;
    /** Creates an entity in dimension 0. Distance is truncated and clamped to 1–group.maxStreamingDistance. Clients get initial data on stream-in without a change event. Rejects invalid groups, unsupported data or failed creation. Removed on resource stop. */
    createVirtualEntity(group: VirtualEntityGroup, pos: Vector3Like, streamingDistance: number, data?: CustomMetaValues<ICustomVirtualEntityStreamSyncedMeta>): Promise<VirtualEntity>;
    /** A group of virtual entities: a player streams at most maxEntitiesInStream of them (truncated, 1–512, the server's cap per group; 0 or missing: 1) within maxStreamingDistance metres (truncated, 1–20000, 20000 by default), and at most 1024 virtual entities over all groups. Rejects with Error when the server creates none. Destroyed with its entities when the resource stops. */
    createVirtualEntityGroup(maxEntitiesInStream: number, maxStreamingDistance?: number): Promise<VirtualEntityGroup>;
    /** Creates a channel for this resource. A spatial channel uses 50 m for missing, non-finite or ≤ 0.01 m ranges and clamps other values to 1–10000 m. Non-spatial channels have unlimited range (`maxDistance = 0`). Add members with `addPlayer`. Stopping the resource removes the channel. */
    createVoiceChannel(spatial: boolean, maxDistance?: number): VoiceChannel;
    /** True when server.toml sets debug = true; also when this resource's [config] table sets debug = true. logDebug writes only then. */
    readonly debug: boolean;
    /** Always 0: the dimension players and created entities start in. */
    readonly defaultDimension: number;
    /** Another name for deleteSyncedMeta: removes the key from every client; false when it was not set. */
    deleteGlobalMeta(key: string): boolean;
    /** Removes a key of the server's own global metadata; false when it was not set. globalMetaChange fires with value undefined. */
    deleteMeta(key: string): boolean;
    /** Removes a key of the global synced metadata, from every client too; false when it was not set. globalSyncedMetaChange fires with value undefined. */
    deleteSyncedMeta(key: string): boolean;
    /** Removes an NPC createNativePed made, for everyone (DELETE_ENTITY): its owner lets its copy go, the others remove the clone. It reads invalid from the call on, and valid again when the answer is false. False when it is gone, or when its owner's client did not negotiate owner migration. */
    destroyNativePed(ped: NativePed | number): Promise<boolean>;
    /** Removes any native vehicle for everyone, a client script's too (DELETE_ENTITY): its owner lets its copy go, the others remove the clone. It reads invalid from the call on, and valid again when the answer is false. False when it is gone, or when its owner's client did not negotiate owner migration. A train's engine takes every carriage of its train with it; a carriage behind its engine is not removed alone (false). */
    destroyNativeVehicle(vehicle: NativeVehicle | number): Promise<boolean>;
    /** A local event for this server's own handlers (varion.on); it does not reach clients. Handlers get copies: arrays and plain objects copied, a Vector3 or RGBA made anew, an entity or function the same object. */
    emit<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomEmitEvent, K>): void;
    /** A Player, Vehicle, Ped or Object among the arguments (or inside them) reaches each client as its own object of that id, null where it has none; a value that cannot be sent (a cycle, a BigInt beyond 2^53, binary data, a Map or Set, nesting past 32 levels) throws here. */
    emitAllClients<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** As emitAllClients, but a Map, Set, Date, BigInt, undefined, NaN and the infinities arrive as they left; a cycle, or more than 15 objects, arrays or Sets inside one another (10 Maps), throws here. */
    emitAllClientsRaw<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** As emitAllClients, but over the unreliable channel: an event may be lost or arrive out of order. One larger than server.toml maxServerScriptEventSize is not sent (logged). */
    emitAllClientsUnreliable<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** Sends an event to one player or to each player of a list. A Player that is no longer valid throws 'Invalid base object' alone and is skipped in a list, so the event never reaches whoever took its number. To reach every player use emitAllClients: a null target sends to nobody. */
    emitClient<K extends string>(target: Player | Player[], eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** As emitClient, but a Map, Set, Date, BigInt, undefined, NaN and the infinities arrive as they left; a cycle, or more than 15 objects, arrays or Sets inside one another (10 Maps), throws here. */
    emitClientRaw<K extends string>(target: Player | Player[], eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** Sends a reliable event to players within a positive radius and in the selected dimension. */
    emitClientsInRange<K extends string>(position: Vector3Like, range: number, dimension: number, eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** As emitClient, but over the unreliable channel: the event may be lost or arrive out of order. A Player no longer valid throws alone and is skipped in a list; duplicates and ids outside 1..65534 are skipped; arguments that cannot be sent throw. */
    emitClientUnreliable<K extends string>(target: Player | Player[], eventName: K, ...args: CustomEventArgs<ICustomServerClientEvent, K>): void;
    /** Emits a local server event. Each argument is copied separately. A copy preserves shared references within one argument. Server entities and other class instances are passed by reference. */
    emitRaw<K extends string>(eventName: K, ...args: CustomEventArgs<ICustomEmitEvent, K>): void;
    Entity: typeof Entity;
    Event: typeof Event;
    /** Runs the handler every 16 ms, in the calling resource's context (a throw is logged), unless a clear function or the resource's stop comes first. Returns its number, one sequence for every kind of timer. */
    everyTick(handler: () => void): number;
    ExplosionType: typeof ExplosionType;
    /** The server's current list: it publishes every change to the mirror first, then answers. */
    fetchNativeVehicles(): Promise<NativeVehicle[]>;
    File: typeof File;
    FileEncoding: typeof FileEncoding;
    /** A new array of all known resources, including stopped ones. Repeated reads reuse the same objects until the resource instance changes. */
    getAllResources(): Resource[];
    /** The ammo type hash of a weapon from GTA's weapon data; 0 for a weapon without ammo (melee) or one the table lacks. The hash is read as uint32. */
    getAmmoHashForWeaponHash(weaponHash: number): number;
    /** The limit entities nearest to the position (negative or missing limit: all) within range metres (0 or less: everywhere) in the dimension (globalDimension: any), filtered by BaseObjectFilterType bits. sortOrder only orders them: SortOrderEnum.Ascending or Descending by distance; the default NoSorting keeps the order of the entity list. */
    getClosestEntities(position: Vector3Like, range: number, dimension: number, limit: number, allowedTypes?: number, sortOrder?: number): (Player | Vehicle | Ped | Object | VirtualEntity | NativeVehicle | NativePed)[];
    /** Milliseconds between the server's colshape checks (server.toml colShapeTickRate, 150 by default). */
    getColShapeTickRate(): number;
    /** Every valid entity: players, the old path's vehicles, NPCs, objects and virtual entities, then native vehicles and NPCs. A new array on each call. */
    getEntities(): (Player | Vehicle | Ped | Object | VirtualEntity | NativeVehicle | NativePed)[];
    /** Every entity in that dimension (globalDimension: in any), filtered by BaseObjectFilterType bits (all by default); unsorted. */
    getEntitiesInDimension(dimension: number, allowedTypes?: number): (Player | Vehicle | Ped | Object | VirtualEntity | NativeVehicle | NativePed)[];
    /** Entities within range metres of the position (0 or less: everywhere) in the dimension (globalDimension: any), filtered by BaseObjectFilterType bits (all by default); unsorted. */
    getEntitiesInRange(position: Vector3Like, range: number, dimension: number, allowedTypes?: number): (Player | Vehicle | Ped | Object | VirtualEntity | NativeVehicle | NativePed)[];
    /** The entity lockdown of the server, or of one dimension (its own, else the server's): which cars, NPCs and objects a client may create; server.toml entityLockdown. */
    getEntityLockdown(dimension?: number): EntityLockdownMode;
    /** The handlers of a server event this resource registered (null or none: the generic ones of on(handler)); outside a resource's code, every resource's. */
    getEventListeners<E extends string | null = null>(eventName?: E): Array<E extends string ? VarionEventHandler<E> : (name: string, ...args: any[]) => any>;
    /** Another name for getSyncedMeta. */
    getGlobalMeta<K extends string>(key: K): CustomMetaValue<ICustomGlobalMeta, K>;
    /** Another name for getSyncedMetaKeys. */
    getGlobalMetaKeys(): string[];
    /** Not what the server loaded: the model hashes of every vehicle in the built-in catalog of GTA's own vehicles, sorted ascending; a new array on each call. Add-on vehicles of server packs are not in it. */
    getLoadedVehicleModels(): number[];
    /** The most objects of the old path one player streams at once (server.toml maxStreamingObjects, 512 by default). */
    getMaxStreamingObjects(): number;
    /** The most NPCs of the old path one player streams at once (server.toml maxStreamingPeds, 512 by default). */
    getMaxStreamingPeds(): number;
    /** The most other players one player streams at once (server.toml maxStreamingPlayers, 128 by default). */
    getMaxStreamingPlayers(): number;
    /** The most vehicles of the old path one player streams at once (server.toml maxStreamingVehicles, 512 by default). */
    getMaxStreamingVehicles(): number;
    /** A value of the server's own global metadata (setMeta); undefined when unset. No client sees it. A copy is stored and a copy read back: arrays and plain objects are copied, a Vector3 or RGBA made anew, an entity or function the same object. */
    getMeta<K extends string>(key: K): CustomMetaValue<ICustomGlobalMeta, K>;
    /** The keys of the server's own global metadata. */
    getMetaKeys(): string[];
    /** The migration radius for legacy vehicles and NPCs in metres. The default is 150 and a configured radius of 1 means one metre. Native entities use streaming visibility and dimension for automatic owner changes. */
    getMigrationDistance(): number;
    /** The threads that hand entities to new owners: 1, the server’s tick. */
    getMigrationThreadCount(): number;
    /** Milliseconds between the server's ownership passes on the old path (server.toml migrationTickRate, 100 by default). */
    getMigrationTickRate(): number;
    /** Every NPC createNativePed made that this host still holds as valid. */
    getNativePeds(): NativePed[];
    /** Every native vehicle, as the host mirrors them (owner and occupant changes at once, positions at most every 100 ms). */
    getNativeVehicles(): NativeVehicle[];
    /** The server's network time: milliseconds since it started, at once. The host keeps the core's net time it was last told (at its start, then with each entity batch) and adds the time since on its own clock. */
    getNetTime(): number;
    /** Every valid object of the old path (createObject). A new array on each call. */
    getObjects(): Object[];
    /** The same as PedModelInfo.get: a ped model of the built-in GTA catalog by hash or name. Throws Error for a model the catalog lacks. */
    getPedModelInfoByHash(model: number | string): IPedModel;
    /** Every valid NPC: the old path's, then those createNativePed made. A new array on each call. */
    getPeds(): (Ped | NativePed)[];
    /** The connected player with this id, or null. */
    getPlayer(id: number): Player | null;
    /** How many players are connected now, as getPlayers().length. */
    getPlayerCount(): number;
    /** Every connected player, ready or not (isReady), from playerConnect through playerDisconnect; a new array on each call. */
    getPlayers(): Player[];
    /** The connected players whose dimension equals it exactly (truncated to a 32-bit integer); globalDimension finds only players in that very dimension. */
    getPlayersInDimension(dimension: number): Player[];
    /** The handlers of a client event (onClient) this resource registered; null or none: the generic ones. Outside a resource's code, every resource's. */
    getRemoteEventListeners<E extends string | null = null>(eventName?: E): Array<E extends string ? (player: Player, ...args: CustomEventArgs<ICustomClientServerEvent, E>) => any : (name: string, player: Player, ...args: any[]) => any>;
    /** The [config] table of resource.toml (a copy); {} for an unknown resource. */
    getResourceConfig(resourceName?: string): Record<string, any>;
    /** A copy of the running server configuration. */
    getServerConfig(): ServerConfig;
    /** The threads that decide what each player sees: 1, the server’s tick. */
    getStreamerThreadCount(): number;
    /** The server's streaming distance in metres (server.toml streamingDistance, 300 by default). */
    getStreamingDistance(): number;
    /** Milliseconds between the server's streaming passes, which decide who sees what (server.toml streamingTickRate, 50 by default). */
    getStreamingTickRate(): number;
    /** A value of the global synced metadata, as this host set it; undefined when unset. */
    getSyncedMeta<K extends string>(key: K): CustomMetaValue<ICustomGlobalSyncedMeta, K>;
    /** The keys of the global synced metadata. */
    getSyncedMetaKeys(): string[];
    /** The threads that receive the sync: 1, the server’s network thread (the uploads are then decoded on the sync pool). */
    getSyncReceiveThreadCount(): number;
    /** The threads that send the sync: the server’s sync pool (server.toml syncThreads; by default half the machine’s hardware threads, at most 12), which also relays and decodes uploads. */
    getSyncSendThreadCount(): number;
    /** A vehicle of the built-in GTA catalog by hash or name (hashed), in older field names than VehicleModelInfo.get (type is a ModelType). Throws Error for a model the catalog lacks, add-on vehicles included. */
    getVehicleModelInfoByHash(model: number | string): IVehicleModel;
    /** Every valid vehicle: the old path's, then native ones. A new array on each call. */
    getVehicles(): (Vehicle | NativeVehicle)[];
    /** Every valid virtual entity. A new array on each call. */
    getVirtualEntities(): VirtualEntity[];
    /** The latest VoiceConnectionState. Starts at 1, then becomes 2 when the JavaScript resource host is ready. It can still be 2 in resourceStop if the shutdown notification has not arrived. */
    getVoiceConnectionState(): number;
    /** A weapon of the built-in GTA catalog by hash or name, as WeaponModelInfo.get but with modelName for its model. Throws Error for a weapon the catalog lacks. */
    getWeaponModelInfoByHash(weapon: number | string): IWeaponModel;
    /** Reads the current game clock from the server. Day and month start at 1. */
    getWorldTime(): Promise<WorldClock>;
    /** The dimension every player sees, -2147483648. */
    readonly globalDimension: number;
    /** Whether the server has a paid feature (Benefit): a Varion server has none, so always false. */
    hasBenefit(benefit: number): boolean;
    /** Another name for hasSyncedMeta. */
    hasGlobalMeta(key: string): boolean;
    /** GTA's joaat hash of the text in lower case, as an unsigned 32-bit number (GET_HASH_KEY for an ASCII name); anything else is turned into text first. */
    hash(name: string): number;
    /** SHA-256 of the text as 64 lowercase hex characters, the same as stringToSHA256. Not comparable with a ConnectionInfo passwordHash or the hash in playerConnectDenied: the client binds those to its connection's transport key, which scripts do not get. The server checks its password itself: a connection scripts see has passed it, a wrong one arrives as playerConnectDenied. */
    hashServerPassword(password: string): string;
    /** Whether the server's own global metadata has the key. */
    hasMeta(key: string): boolean;
    /** Whether a resource of that name is loaded and not stopped; false for one that is stopped or failed to load. */
    hasResource(resourceName: string): boolean;
    /** Whether the global synced metadata has the key. */
    hasSyncedMeta(key: string): boolean;
    /** Always false on the server. */
    readonly isClient: boolean;
    /** Always true on the server. */
    readonly isServer: boolean;
    /** True during an orderly shutdown of the whole server. Check this in resourceStop to distinguish a server shutdown from a resource or script host restart. An unexpected exit may give no notification. */
    readonly isServerShuttingDown: boolean;
    KeyCode: typeof KeyCode;
    /** In a resource bought on the platform: the terms it runs under. null in every other resource. */
    license: ResourceLicense | null;
    /** Writes one line to the server console at info level: a string as it is, anything else as util.inspect shows it ({ a: 1 }), joined by spaces; a line over 8192 bytes is cut. */
    log(...args: unknown[]): void;
    /** Writes a debug line, a string as it is and anything else as util.inspect shows it, only while debug is true: server.toml's debug, or this resource's [config] debug = true. */
    logDebug(...args: unknown[]): void;
    /** As log, at error level. */
    logError(...args: unknown[]): void;
    /** As log, at warning level. */
    logWarning(...args: unknown[]): void;
    Marker: typeof Marker;
    MarkerType: typeof MarkerType;
    ModelType: typeof ModelType;
    NativePed: typeof NativePed;
    NativeVehicle: typeof NativeVehicle;
    /** Runs the handler once on the next turn of the host's loop, in the calling resource's context (a throw is logged), unless a clear function or the resource's stop comes first. Returns its number, one sequence for every kind of timer. */
    nextTick<A extends unknown[]>(handler: (...args: A) => void, ...args: A): number;
    NumberPlateStyle: typeof NumberPlateStyle;
    Object: typeof Object;
    /** Removes this resource's registrations of the handler for the event, once() ones included; off(handler) removes one that on(handler) registered for every event. Without a handler nothing is removed. Another resource's handlers are never touched. */
    off<E extends VarionEventName>(event: E, handler: VarionEventHandler<E>): void;
    off(handler: (event: string, ...args: any[]) => void): void;
    /** Removes this resource's onClient registrations of the handler for the event; offClient(handler) removes one registered for every client event. Without a handler nothing is removed. Another resource's handlers are never touched. */
    offClient<K extends string>(eventName: K, handler: (player: Player, ...args: CustomEventArgs<ICustomClientServerEvent, K>) => void): void;
    offClient(handler: (eventName: string, player: Player, ...args: any[]) => void): void;
    /** Removes the RPC handler of that name if this resource registered it (with a handler: only if it is that one). There is one handler per name. */
    offRpc<K extends string>(rpcName: K, handler?: (player: Player, ...args: CustomEventArgs<ICustomClientServerRpc, K>) => CustomRpcResult<ICustomClientServerRpc, K> | Promise<CustomRpcResult<ICustomClientServerRpc, K>>): void;
    /** Calls the handler on each such event, from the server or varion.emit; on(handler) gets every event a script emits (not the built-in ones), its name first. It runs only while its resource runs and goes when it stops, a throw in it is logged, and registering outside a resource's code throws. */
    on<E extends VarionEventName>(event: E, handler: VarionEventHandler<E>): VarionEventHandle;
    on(handler: (event: string, ...args: any[]) => void): VarionEventHandle;
    /** As on, but the handler is removed before its first call. */
    once<E extends VarionEventName>(event: E, handler: VarionEventHandler<E>): VarionEventHandle;
    once(handler: (event: string, ...args: any[]) => void): VarionEventHandle;
    /** As onClient, but the handler is removed after its first call. Throws outside a resource's code; a non-function handler is ignored. */
    onceClient<K extends string>(eventName: K, handler: (player: Player, ...args: CustomEventArgs<ICustomClientServerEvent, K>) => void): VarionEventHandle;
    onceClient(handler: (eventName: string, player: Player, ...args: any[]) => void): VarionEventHandle;
    /** Calls the handler with the sending player and the arguments when a client sends the event (emitServer there); onClient(handler) gets every client event, its name first. Entity references arrive as this server's objects (null where it has none), a byte array (MValue.byteArray there) as an ArrayBuffer; registering outside a resource's code throws. */
    onClient<K extends string>(eventName: K, handler: (player: Player, ...args: CustomEventArgs<ICustomClientServerEvent, K>) => void): VarionEventHandle;
    onClient(handler: (eventName: string, player: Player, ...args: any[]) => void): VarionEventHandle;
    /** The handler's result (or the value its Promise resolves to) is the client's answer; a throw, or a returned Error, rejects the client's callServer with its message. One handler per name: a second throws while the first's resource runs. */
    onRpc<K extends string>(rpcName: K, handler: (player: Player, ...args: CustomEventArgs<ICustomClientServerRpc, K>) => CustomRpcResult<ICustomClientServerRpc, K> | Promise<CustomRpcResult<ICustomClientServerRpc, K>>): void;
    Ped: typeof Ped;
    PedConfigFlag: typeof PedConfigFlag;
    PedModelInfo: typeof PedModelInfo;
    Permission: typeof Permission;
    Player: typeof Player;
    PointBlip: typeof PointBlip;
    Quaternion: typeof Quaternion;
    RadioStation: typeof RadioStation;
    RadiusBlip: typeof RadiusBlip;
    /** Registers a Rayfire map object (such as breakable glass) by its exact GTA name at a place, radius 0.25–10 m (3 by default); with allowReports clients' reports of it are accepted. Names: 1–63 of A–Z a–z 0–9 _ . -; a bad name, radius, position, dimension or non-boolean allowReports throws. */
    registerRayfireTarget(exactName: string, position: Vector3Like, radius?: number, dimension?: number, allowReports?: boolean): void;
    /** Registers a door ("door", 1) or prop ("prop", 3) of a model name or hash at a place as a world-state target; with allowClientReports clients' reports of its state are accepted. Throws for glass, subject 0, coordinates beyond ±100000, a non-integer dimension or a non-boolean allowClientReports. */
    registerWorldStateTarget(kind: number | string, subject: number | string, position: Vector3Like, dimension?: number, allowClientReports?: boolean): void;
    Resource: typeof Resource;
    /** The name of the resource whose code is running. */
    readonly resourceName: string;
    /** Queues a stop followed by a start. Check the resource name in `anyResourceStart` to confirm the new instance started. While its resource.toml or client files cannot be used, the resource keeps running and the server console says why. */
    restartResource(resourceName: string): void;
    RGBA: typeof RGBA;
    /** The server's root folder (the folder of server.toml) when the core names it to the script host; otherwise the host's working directory (process.cwd()), which is the server's root on Linux and the bundled Node runtime's folder on Windows. */
    readonly rootDir: string;
    /** The same text as version, the engine version: the engine's SDK (types and client runtime) carries the engine's version. It is not the version of the varion command-line tools. */
    readonly sdkVersion: string;
    Seat: typeof Seat;
    /** "local" (or 1): each GTA makes its own ambient NPCs and cars at these densities, 0–1 (1 by default; scenarioPeds follows peds, parkedVehicles follows vehicles), not synced between players. Any other mode: only server entities, random events suppressed; a density outside 0–1 makes the server ignore the call. */
    setAmbientPopulation(mode?: "server" | "local" | 0 | 1, densities?: { peds?: number; scenarioPeds?: number; vehicles?: number; parkedVehicles?: number }): void;
    /** Turns the city's artificial lights off for every player (SET_ARTIFICIAL_LIGHTS_STATE); affectsVehicles (true by default) takes vehicle lights too. */
    setBlackout(enabled: boolean, affectsVehicles?: boolean): void;
    /** How fast the world clock runs for every player: game seconds per real second, 0–3600; another value is ignored. */
    setClockRate(gameSecondsPerRealSecond: number): void;
    /** Sets the milliseconds between the server's colshape checks: truncated and clamped to 1–60000; a value that is not a finite number keeps the current one. */
    setColShapeTickRate(rate: number): void;
    /** With named fields day and month both start at 1 and an invalid date or time throws RangeError. Sets the world date and time for every player. With positional arguments, month 0–11 (0 is January), day 1–31 within that month, year 1–9999, values truncated to integers. An invalid date is ignored. */
    setDateTime(day: number, month: number, year: number, hour: number, minute: number, second?: number): void;
    setDateTime(date: WorldDateTime): void;
    /** Sets a map door's door-system state (an integer 0–6) and, when given, its open ratio (-1 to 1) for the players of the dimension (worldStateGlobalDimension: all). A bad door, state, ratio, position or dimension throws. */
    setDoorState(doorHash: number | string, position: Vector3Like, systemState: number, openRatio?: number | null, dimension?: number): void;
    /** Sets the entity lockdown of the server, or of one dimension; null with a dimension gives it the server's mode again. A client's new entity is judged by its owner's dimension; one the mode refuses is removed at once, at its owner too. */
    setEntityLockdown(mode: EntityLockdownMode): void;
    setEntityLockdown(mode: EntityLockdownMode | null, dimension: number): void;
    /** Breaks (true, the default) or mends (false) the glass of a Rayfire target that registerRayfireTarget made under the same exact name, position and dimension, for the players of the dimension; the server ignores a target it does not have. A bad name, position or dimension, or a non-boolean broken throws. */
    setGlassState(exactName: string, position: Vector3Like, broken?: boolean, dimension?: number): void;
    /** Another name for setSyncedMeta: every client reads the value. Key 1–1024 UTF-8 bytes, value up to 512 KiB as JSON; throws for a value that cannot be sent. */
    setGlobalMeta<K extends string>(key: K, value: CustomMetaValue<ICustomGlobalMeta, K>): void;
    setGlobalMeta(values: CustomMetaValues<ICustomGlobalMeta>): void;
    /** GTA's gravity preset for every player (SET_GRAVITY_LEVEL), 0–3, truncated to an integer; another value is ignored. */
    setGravity(level: number): void;
    /** Runs the handler every delay ms with the extra arguments, in the calling resource's context (a throw is logged), unless a clear function or the resource's stop comes first. Returns its number, one sequence for every kind of timer. */
    setInterval<A extends unknown[]>(handler: (...args: A) => void, delay?: number, ...args: A): number;
    /** Marks a static map object of that model within radius metres (0.05–50, 1 by default) of the position as destroyed, or restores it with destroyed false, for every player, later ones too. A bad call (model 0, radius or coordinates out of range, over 4096 objects) is logged and ignored; TypeError for a position without finite x, y and z. */
    setMapObjectDestroyed(model: number | string, position: Vector3Like, radius?: number, destroyed?: boolean): void;
    /** Sets how many objects of the old path one player streams at most: truncated and clamped to 0–512; a value that is not a finite number keeps the current one. */
    setMaxStreamingObjects(limit: number): void;
    /** Sets how many NPCs of the old path one player streams at most: truncated and clamped to 0–512; a value that is not a finite number keeps the current one. */
    setMaxStreamingPeds(limit: number): void;
    /** Sets the player streaming limit to a whole number from 1 to 128. Values below 1 or non-finite values leave the limit unchanged. Other values are truncated and capped at 128. */
    setMaxStreamingPlayers(limit: number): void;
    /** Sets how many vehicles of the old path one player streams at most: truncated and clamped to 0–512; a value that is not a finite number keeps the current one. */
    setMaxStreamingVehicles(limit: number): void;
    /** The server's own global metadata: no client sees it; globalMetaChange fires on a change. */
    setMeta<K extends string>(key: K, value: CustomMetaValue<ICustomGlobalMeta, K>): void;
    /** Sets the migration radius for legacy vehicles and NPCs from 1 to 20000 metres. See getMigrationDistance. */
    setMigrationDistance(distance: number): void;
    /** Changes nothing and says so in the log: they are fixed while the server runs (server.toml syncThreads sets the sync pool at the start). */
    setMigrationThreadCount(count: number): void;
    /** Sets the milliseconds between the server's ownership passes on the old path: truncated and clamped to 1–60000; a value that is not a finite number keeps the current one. */
    setMigrationTickRate(rate: number): void;
    /** Sets the server password for the next connections; an empty string turns it off. Throws TypeError for a non-string and RangeError past 1024 UTF-8 bytes. */
    setPassword(password: string): void;
    /** Deletes a map prop of that model at the position for the players of the dimension (worldStateGlobalDimension: all). flags must be WorldPropState.Deleted (2), the default; another flag, a bad model, position or dimension throws. */
    setPropState(model: number | string, position: Vector3Like, flags?: number, dimension?: number): void;
    /** Turns GTA's random events off (true) or back on for every player; turning them on works only in setAmbientPopulation("local"). */
    setRandomEventsSuppressed(suppressed: boolean): void;
    /** Changes nothing and says so in the log: they are fixed while the server runs (server.toml syncThreads sets the sync pool at the start). */
    setStreamerThreadCount(count: number): void;
    /** Sets the server's streaming distance: truncated and clamped to 1–20000 m; a value that is not a finite number keeps the current one. */
    setStreamingDistance(distance: number): void;
    /** Sets the milliseconds between the server's streaming passes, which decide who sees what: truncated and clamped to 1–60000; a value that is not a finite number keeps the current one. */
    setStreamingTickRate(rate: number): void;
    /** Global synced metadata: every client reads it (getSyncedMeta there); globalSyncedMetaChange fires on a change. Throws for a value that cannot be sent. */
    setSyncedMeta<K extends string>(key: K, value: CustomMetaValue<ICustomGlobalSyncedMeta, K>): void;
    /** Changes nothing and says so in the log: they are fixed while the server runs (server.toml syncThreads sets the sync pool at the start). */
    setSyncReceiveThreadCount(count: number): void;
    /** Changes nothing and says so in the log: they are fixed while the server runs (server.toml syncThreads sets the sync pool at the start). */
    setSyncSendThreadCount(count: number): void;
    /** Sets the world clock for every player: hour 0–23, minute and second 0–59, each truncated to an integer; a call with a value out of range is ignored. */
    setTime(hour: number, minute: number, second?: number): void;
    /** Runs the handler once after delay ms with the extra arguments, in the calling resource's context (a throw is logged), unless a clear function or the resource's stop comes first. Returns its number, one sequence for every kind of timer. */
    setTimeout<A extends unknown[]>(handler: (...args: A) => void, delay?: number, ...args: A): number;
    /** The game speed for every player, 0.05–1 (1 is normal); another value is ignored. */
    setTimeScale(scale: number): void;
    /** The server's traffic-light cycle, restarted now: green 1000–120000 ms, yellow 500–30000 ms, truncated; out of range is ignored. Clients follow it while setTrafficLightsAuthoritative(true). */
    setTrafficLightCycle(greenMs: number, yellowMs: number): void;
    /** True: each client drives the traffic lights near it by the server's cycle (setTrafficLightCycle), so every player sees the same lights; false gives them back to GTA. */
    setTrafficLightsAuthoritative(enabled: boolean): void;
    /** An external voice server: a Varion server’s voice chat is built in, so none is used; the call changes nothing and says so in the log. */
    setVoiceExternal(host: string, port: number): void;
    /** An external voice server (its public address): a Varion server’s voice chat is built in, so none is used; the call changes nothing and says so in the log. */
    setVoiceExternalPublic(host: string, port: number): void;
    /** A WeatherType value; transitionMs blends from the current weather (0: at once). */
    setWeather(weather: number, transitionMs?: number): void;
    SortOrderEnum: typeof SortOrderEnum;
    /** Queues a start request. The target runs `resourceStart` during initialization. In another resource, check the name in `anyResourceStart` and watch `anyResourceError` for errors. Starting an already running resource emits no new start event. */
    startResource(resourceName: string): void;
    /** Queues a stop request. For JS resources, `resourceStop` runs in the target. Other resources can check its name in `anyResourceStop`. Cleanup finishes after the notification. */
    stopResource(resourceName: string): void;
    /** Asks the server to shut down in order; it stops at its next tick. */
    stopServer(): void;
    /** SHA-256 of the text in UTF-8, as 64 lowercase hex characters; a non-string is converted with String. */
    stringToSHA256(value: string): string;
    TextLabel: typeof TextLabel;
    /** Starts a timer under the label ("default" by default); timeEnd logs it. Labels are shared by every resource of the host. */
    time(label?: string): void;
    /** Logs "label: N.NNNms" since time(label) and forgets the label; does nothing for a label time did not start. */
    timeEnd(label?: string): void;
    Timers: typeof Timers;
    /** Switches the world sync profiler (server.toml worldProfiler) on or off while the server runs: its report goes to the server log every worldProfilerIntervalMs, the first one a period after it is switched on. */
    toggleWorldProfiler(state: boolean): void;
    /** Removes a Rayfire target that registerRayfireTarget made, with its state. Throws for a bad name, position or dimension. */
    unregisterRayfireTarget(exactName: string, position: Vector3Like, dimension?: number): void;
    Utils: typeof Utils;
    Vector2: typeof Vector2;
    Vector3: typeof Vector3;
    Vehicle: typeof Vehicle;
    VehicleBumper: typeof VehicleBumper;
    VehicleBumperDamage: typeof VehicleBumperDamage;
    VehicleDoor: typeof VehicleDoor;
    VehicleDoorState: typeof VehicleDoorState;
    VehicleLockState: typeof VehicleLockState;
    VehicleModelInfo: typeof VehicleModelInfo;
    VehicleModType: typeof VehicleModType;
    VehiclePart: typeof VehiclePart;
    VehiclePartDamage: typeof VehiclePartDamage;
    /** The engine version as "major.minor.patch" text. */
    readonly version: string;
    VirtualEntity: typeof VirtualEntity;
    VirtualEntityGroup: typeof VirtualEntityGroup;
    VoiceChannel: typeof VoiceChannel;
    VoiceConnectionState: typeof VoiceConnectionState;
    WeaponModelInfo: typeof WeaponModelInfo;
    WeatherType: typeof WeatherType;
    WindowTint: typeof WindowTint;
    WorldObject: typeof WorldObject;
    worldObjects: typeof worldObjects;
    WorldPropState: typeof WorldPropState;
    /** -2147483648: the dimension to give setDoorState, setPropState and the Rayfire calls for a state every dimension shares. */
    worldStateGlobalDimension: number;
    WorldStateKind: typeof WorldStateKind;
};

/** The type of the VARION API object. */
export type VarionApi = typeof varion;
export { varion };
export default varion;

// Resource scripts use the API as globals, without importing anything.
declare global {
    const varion: VarionApi;
}
