// Generated from the VARION TypeScript declarations. Run npm run types:sync to refresh.
using System;
using Transpose;

namespace Varion
{
    [External, Name("Program.RuntimeApi")]
    public static class Api
    {
        [Name("AmmoSpecialType")] public static extern dynamic AmmoSpecialType { get; }
        [Name("AreaBlip")] public static extern dynamic AreaBlip { get; }
        [Name("AudioCategories")] public static extern dynamic AudioCategories { get; }
        [Name("BaseObject")] public static extern dynamic BaseObject { get; }
        [Name("BaseObjectFilterType")] public static extern dynamic BaseObjectFilterType { get; }
        [Name("BaseObjectType")] public static extern dynamic BaseObjectType { get; }
        [Name("Benefit")] public static extern dynamic Benefit { get; }
        [Name("Blip")] public static extern dynamic Blip { get; }
        [Name("BlipColor")] public static extern dynamic BlipColor { get; }
        [Name("BlipSprite")] public static extern dynamic BlipSprite { get; }
        [Name("BlipType")] public static extern dynamic BlipType { get; }
        [Name("BodyPart")] public static extern dynamic BodyPart { get; }
        [Name("branch")] public static extern string Branch { get; }
        [Name("Checkpoint")] public static extern dynamic Checkpoint { get; }
        [Name("CheckpointType")] public static extern dynamic CheckpointType { get; }
        [Name("CloudAuthResult")] public static extern dynamic CloudAuthResult { get; }
        [Name("Colshape")] public static extern dynamic Colshape { get; }
        [Name("ColshapeBox")] public static extern dynamic ColshapeBox { get; }
        [Name("ColshapeCircle")] public static extern dynamic ColshapeCircle { get; }
        [Name("ColshapeCuboid")] public static extern dynamic ColshapeCuboid { get; }
        [Name("ColshapeCylinder")] public static extern dynamic ColshapeCylinder { get; }
        [Name("ColshapePolygon")] public static extern dynamic ColshapePolygon { get; }
        [Name("ColshapeRectangle")] public static extern dynamic ColshapeRectangle { get; }
        [Name("ColshapeSphere")] public static extern dynamic ColshapeSphere { get; }
        [Name("ColShapeType")] public static extern dynamic ColShapeType { get; }
        [Name("ConnectDeniedReason")] public static extern dynamic ConnectDeniedReason { get; }
        [Name("ConnectionInfo")] public static extern dynamic ConnectionInfo { get; }
        [Name("console")] public static extern dynamic Console { get; }
        [Name("debug")] public static extern bool Debug { get; }
        [Name("defaultDimension")] public static extern double DefaultDimension { get; }
        public delegate void EmitCall(string @eventName, params object[] @args);
        public static extern EmitCall Emit { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emit')")] get; }
        public delegate void EmitAllClientsCall(string @eventName, params object[] @args);
        public static extern EmitAllClientsCall EmitAllClients { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitAllClients')")] get; }
        public delegate void EmitAllClientsRawCall(string @eventName, params object[] @args);
        public static extern EmitAllClientsRawCall EmitAllClientsRaw { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitAllClientsRaw')")] get; }
        public delegate void EmitAllClientsUnreliableCall(string @eventName, params object[] @args);
        public static extern EmitAllClientsUnreliableCall EmitAllClientsUnreliable { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitAllClientsUnreliable')")] get; }
        public delegate void EmitClientCall(object @target, string @eventName, params object[] @args);
        public static extern EmitClientCall EmitClient { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitClient')")] get; }
        public delegate void EmitClientRawCall(object @target, string @eventName, params object[] @args);
        public static extern EmitClientRawCall EmitClientRaw { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitClientRaw')")] get; }
        public delegate void EmitClientsInRangeCall(object @position, double @range, double @dimension, string @eventName, params object[] @args);
        public static extern EmitClientsInRangeCall EmitClientsInRange { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitClientsInRange')")] get; }
        public delegate void EmitClientUnreliableCall(object @target, string @eventName, params object[] @args);
        public static extern EmitClientUnreliableCall EmitClientUnreliable { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitClientUnreliable')")] get; }
        public delegate void EmitRawCall(string @eventName, params object[] @args);
        public static extern EmitRawCall EmitRaw { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitRaw')")] get; }
        [Name("Entity")] public static extern dynamic Entity { get; }
        [Name("Event")] public static extern dynamic Event { get; }
        [Name("ExplosionType")] public static extern dynamic ExplosionType { get; }
        [Name("File")] public static extern dynamic File { get; }
        [Name("FileEncoding")] public static extern dynamic FileEncoding { get; }
        [Name("globalDimension")] public static extern double GlobalDimension { get; }
        [Name("isClient")] public static extern bool IsClient { get; }
        [Name("isServer")] public static extern bool IsServer { get; }
        [Name("isServerShuttingDown")] public static extern bool IsServerShuttingDown { get; }
        [Name("KeyCode")] public static extern dynamic KeyCode { get; }
        [Name("license")] public static extern dynamic License { get; }
        public delegate void LogCall(params object[] @args);
        public static extern LogCall Log { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'log')")] get; }
        public delegate void LogDebugCall(params object[] @args);
        public static extern LogDebugCall LogDebug { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'logDebug')")] get; }
        public delegate void LogErrorCall(params object[] @args);
        public static extern LogErrorCall LogError { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'logError')")] get; }
        public delegate void LogWarningCall(params object[] @args);
        public static extern LogWarningCall LogWarning { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'logWarning')")] get; }
        [Name("Marker")] public static extern dynamic Marker { get; }
        [Name("MarkerType")] public static extern dynamic MarkerType { get; }
        [Name("ModelType")] public static extern dynamic ModelType { get; }
        [Name("NativePed")] public static extern dynamic NativePed { get; }
        [Name("NativeVehicle")] public static extern dynamic NativeVehicle { get; }
        [Name("NumberPlateStyle")] public static extern dynamic NumberPlateStyle { get; }
        [Name("Object")] public static extern dynamic GameObject { get; }
        [Name("Ped")] public static extern dynamic Ped { get; }
        [Name("PedConfigFlag")] public static extern dynamic PedConfigFlag { get; }
        [Name("PedModelInfo")] public static extern dynamic PedModelInfo { get; }
        [Name("Permission")] public static extern dynamic Permission { get; }
        [Name("Player")] public static extern dynamic Player { get; }
        [Name("PointBlip")] public static extern dynamic PointBlip { get; }
        [Name("Quaternion")] public static extern dynamic Quaternion { get; }
        [Name("RadioStation")] public static extern dynamic RadioStation { get; }
        [Name("RadiusBlip")] public static extern dynamic RadiusBlip { get; }
        [Name("Resource")] public static extern dynamic Resource { get; }
        [Name("resourceName")] public static extern string ResourceName { get; }
        [Name("RGBA")] public static extern dynamic RGBA { get; }
        [Name("rootDir")] public static extern string RootDir { get; }
        [Name("sdkVersion")] public static extern string SdkVersion { get; }
        [Name("Seat")] public static extern dynamic Seat { get; }
        [Name("SortOrderEnum")] public static extern dynamic SortOrderEnum { get; }
        [Name("TextLabel")] public static extern dynamic TextLabel { get; }
        [Name("Timers")] public static extern dynamic Timers { get; }
        [Name("Utils")] public static extern dynamic Utils { get; }
        [Name("Vector2")] public static extern dynamic Vector2 { get; }
        [Name("Vector3")] public static extern dynamic Vector3 { get; }
        [Name("Vehicle")] public static extern dynamic Vehicle { get; }
        [Name("VehicleBumper")] public static extern dynamic VehicleBumper { get; }
        [Name("VehicleBumperDamage")] public static extern dynamic VehicleBumperDamage { get; }
        [Name("VehicleDoor")] public static extern dynamic VehicleDoor { get; }
        [Name("VehicleDoorState")] public static extern dynamic VehicleDoorState { get; }
        [Name("VehicleLockState")] public static extern dynamic VehicleLockState { get; }
        [Name("VehicleModelInfo")] public static extern dynamic VehicleModelInfo { get; }
        [Name("VehicleModType")] public static extern dynamic VehicleModType { get; }
        [Name("VehiclePart")] public static extern dynamic VehiclePart { get; }
        [Name("VehiclePartDamage")] public static extern dynamic VehiclePartDamage { get; }
        [Name("version")] public static extern string Version { get; }
        [Name("VirtualEntity")] public static extern dynamic VirtualEntity { get; }
        [Name("VirtualEntityGroup")] public static extern dynamic VirtualEntityGroup { get; }
        [Name("VoiceChannel")] public static extern dynamic VoiceChannel { get; }
        [Name("VoiceConnectionState")] public static extern dynamic VoiceConnectionState { get; }
        [Name("WeaponModelInfo")] public static extern dynamic WeaponModelInfo { get; }
        [Name("WeatherType")] public static extern dynamic WeatherType { get; }
        [Name("WindowTint")] public static extern dynamic WindowTint { get; }
        [Name("WorldObject")] public static extern dynamic WorldObject { get; }
        [Name("worldObjects")] public static extern dynamic WorldObjects { get; }
        [Name("WorldPropState")] public static extern dynamic WorldPropState { get; }
        [Name("worldStateGlobalDimension")] public static extern double WorldStateGlobalDimension { get; }
        [Name("WorldStateKind")] public static extern dynamic WorldStateKind { get; }
        [Name("addClientConfigKey")] public static extern void AddClientConfigKey(string @key);
        [Name("clearEveryTick")] public static extern void ClearEveryTick(double @id);
        [Name("clearInterval")] public static extern void ClearInterval(double @id);
        [Name("clearNextTick")] public static extern void ClearNextTick(double @id);
        [Name("clearTimeout")] public static extern void ClearTimeout(double @id);
        [Name("clearTimer")] public static extern void ClearTimer(double @id);
        [Template("Program.RuntimeApi.clearWorldState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}), {3})")] public static extern void ClearWorldState(object @kind, object @subject, object @position, double @dimension);
        [Template("Program.RuntimeApi.clearWorldState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern void ClearWorldState(object @kind, object @subject, object @position);
        [Name("createAreaBlip")] public static extern AreaBlip CreateAreaBlip(double @x, double @y, double @z, double @width, double @height, double @color, double @dimension);
        [Name("createAreaBlip")] public static extern AreaBlip CreateAreaBlip(double @x, double @y, double @z, double @width, double @height, double @color);
        [Name("createAreaBlip")] public static extern AreaBlip CreateAreaBlip(double @x, double @y, double @z, double @width, double @height);
        [Template("Program.RuntimeApi.createBlip(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic CreateBlip(object @options);
        [Template("Program.RuntimeApi.createCheckpoint(Program.RuntimeApi.csPlain({0}))")] public static extern Checkpoint CreateCheckpoint(object @options);
        [Template("Program.RuntimeApi.createColshape(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic CreateColshape(object @options);
        [Name("createColshapeBox")] public static extern ColshapeBox CreateColshapeBox(double @x, double @y, double @z, double @halfX, double @halfY, double @halfZ, double @dimension);
        [Name("createColshapeBox")] public static extern ColshapeBox CreateColshapeBox(double @x, double @y, double @z, double @halfX, double @halfY, double @halfZ);
        [Name("createColshapeCircle")] public static extern ColshapeCircle CreateColshapeCircle(double @x, double @y, double @radius, double @dimension);
        [Name("createColshapeCircle")] public static extern ColshapeCircle CreateColshapeCircle(double @x, double @y, double @radius);
        [Name("createColshapeCylinder")] public static extern ColshapeCylinder CreateColshapeCylinder(double @x, double @y, double @z, double @radius, double @height, double @dimension);
        [Name("createColshapeCylinder")] public static extern ColshapeCylinder CreateColshapeCylinder(double @x, double @y, double @z, double @radius, double @height);
        [Name("createColshapePolygon")] public static extern ColshapePolygon CreateColshapePolygon(object[] @points, double @minZ, double @maxZ, double @dimension);
        [Name("createColshapePolygon")] public static extern ColshapePolygon CreateColshapePolygon(object[] @points, double @minZ, double @maxZ);
        [Name("createColshapeRectangle")] public static extern ColshapeRectangle CreateColshapeRectangle(double @x, double @y, double @halfX, double @halfY, double @dimension);
        [Name("createColshapeRectangle")] public static extern ColshapeRectangle CreateColshapeRectangle(double @x, double @y, double @halfX, double @halfY);
        [Name("createColshapeSphere")] public static extern ColshapeSphere CreateColshapeSphere(double @x, double @y, double @z, double @radius, double @dimension);
        [Name("createColshapeSphere")] public static extern ColshapeSphere CreateColshapeSphere(double @x, double @y, double @z, double @radius);
        [Template("Program.RuntimeApi.createMarker(Program.RuntimeApi.csPlain({0}))")] public static extern Marker CreateMarker(object @options);
        [Template("Program.RuntimeApi.createNativePed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern dynamic CreateNativePed(object @model, object @pos, double @heading, double @dimension);
        [Template("Program.RuntimeApi.createNativePed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic CreateNativePed(object @model, object @pos, double @heading);
        [Template("Program.RuntimeApi.createNativePed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic CreateNativePed(object @model, object @pos);
        [Template("Program.RuntimeApi.createNativeTrain({0}, Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern dynamic CreateNativeTrain(double @variation, object @pos, bool @direction, double @dimension);
        [Template("Program.RuntimeApi.createNativeTrain({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic CreateNativeTrain(double @variation, object @pos, bool @direction);
        [Template("Program.RuntimeApi.createNativeTrain({0}, Program.RuntimeApi.csPlain({1}))")] public static extern dynamic CreateNativeTrain(double @variation, object @pos);
        [Template("Program.RuntimeApi.createNativeVehicle(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2}, {3}, {4})")] public static extern dynamic CreateNativeVehicle(object @model, object @pos, double @heading, double @dimension, string @kind);
        [Template("Program.RuntimeApi.createNativeVehicle(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern dynamic CreateNativeVehicle(object @model, object @pos, double @heading, double @dimension);
        [Template("Program.RuntimeApi.createNativeVehicle(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic CreateNativeVehicle(object @model, object @pos, double @heading);
        [Template("Program.RuntimeApi.createNativeVehicle(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic CreateNativeVehicle(object @model, object @pos);
        [Template("Program.RuntimeApi.createObject(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern dynamic CreateObject(object @model, object @pos, object @rot);
        [Template("Program.RuntimeApi.createObject(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic CreateObject(object @model, object @pos);
        [Template("Program.RuntimeApi.createPed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern dynamic CreatePed(object @model, object @pos, object @rot);
        [Template("Program.RuntimeApi.createPed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic CreatePed(object @model, object @pos);
        [Name("createRadiusBlip")] public static extern RadiusBlip CreateRadiusBlip(double @x, double @y, double @z, double @radius, double @color, double @dimension);
        [Name("createRadiusBlip")] public static extern RadiusBlip CreateRadiusBlip(double @x, double @y, double @z, double @radius, double @color);
        [Name("createRadiusBlip")] public static extern RadiusBlip CreateRadiusBlip(double @x, double @y, double @z, double @radius);
        [Template("Program.RuntimeApi.createTextLabel(Program.RuntimeApi.csPlain({0}))")] public static extern TextLabel CreateTextLabel(object @options);
        [Template("Program.RuntimeApi.createVehicle(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern dynamic CreateVehicle(object @model, object @pos, object @rot);
        [Template("Program.RuntimeApi.createVehicle(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic CreateVehicle(object @model, object @pos);
        [Template("Program.RuntimeApi.createVirtualEntity({0}, Program.RuntimeApi.csPlain({1}), {2}, Program.RuntimeApi.csPlain({3}))")] public static extern dynamic CreateVirtualEntity(VirtualEntityGroup @group, object @pos, double @streamingDistance, object @data);
        [Template("Program.RuntimeApi.createVirtualEntity({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic CreateVirtualEntity(VirtualEntityGroup @group, object @pos, double @streamingDistance);
        [Name("createVirtualEntityGroup")] public static extern dynamic CreateVirtualEntityGroup(double @maxEntitiesInStream, double @maxStreamingDistance);
        [Name("createVirtualEntityGroup")] public static extern dynamic CreateVirtualEntityGroup(double @maxEntitiesInStream);
        [Name("createVoiceChannel")] public static extern VoiceChannel CreateVoiceChannel(bool @spatial, double @maxDistance);
        [Name("createVoiceChannel")] public static extern VoiceChannel CreateVoiceChannel(bool @spatial);
        [Name("deleteGlobalMeta")] public static extern bool DeleteGlobalMeta(string @key);
        [Name("deleteMeta")] public static extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public static extern bool DeleteSyncedMeta(string @key);
        [Template("Program.RuntimeApi.destroyNativePed(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic DestroyNativePed(object @ped);
        [Template("Program.RuntimeApi.destroyNativeVehicle(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic DestroyNativeVehicle(object @vehicle);
        [Name("everyTick")] public static extern double EveryTick(Action @handler);
        [Name("fetchNativeVehicles")] public static extern dynamic FetchNativeVehicles();
        [Name("getAllResources")] public static extern Resource[] GetAllResources();
        [Name("getAmmoHashForWeaponHash")] public static extern double GetAmmoHashForWeaponHash(double @weaponHash);
        [Template("Program.RuntimeApi.getClosestEntities(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4}, {5})")] public static extern dynamic[] GetClosestEntities(object @position, double @range, double @dimension, double @limit, double @allowedTypes, double @sortOrder);
        [Template("Program.RuntimeApi.getClosestEntities(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4})")] public static extern dynamic[] GetClosestEntities(object @position, double @range, double @dimension, double @limit, double @allowedTypes);
        [Template("Program.RuntimeApi.getClosestEntities(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3})")] public static extern dynamic[] GetClosestEntities(object @position, double @range, double @dimension, double @limit);
        [Name("getColShapeTickRate")] public static extern double GetColShapeTickRate();
        [Name("getEntities")] public static extern dynamic[] GetEntities();
        [Name("getEntitiesInDimension")] public static extern dynamic[] GetEntitiesInDimension(double @dimension, double @allowedTypes);
        [Name("getEntitiesInDimension")] public static extern dynamic[] GetEntitiesInDimension(double @dimension);
        [Template("Program.RuntimeApi.getEntitiesInRange(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3})")] public static extern dynamic[] GetEntitiesInRange(object @position, double @range, double @dimension, double @allowedTypes);
        [Template("Program.RuntimeApi.getEntitiesInRange(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public static extern dynamic[] GetEntitiesInRange(object @position, double @range, double @dimension);
        [Name("getEntityLockdown")] public static extern dynamic GetEntityLockdown(double @dimension);
        [Name("getEntityLockdown")] public static extern dynamic GetEntityLockdown();
        [Template("Program.RuntimeApi.getEventListeners(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic[] GetEventListeners(object @eventName);
        [Name("getEventListeners")] public static extern dynamic[] GetEventListeners();
        [Name("getGlobalMeta")] public static extern dynamic GetGlobalMeta(string @key);
        [Name("getGlobalMetaKeys")] public static extern string[] GetGlobalMetaKeys();
        [Name("getLoadedVehicleModels")] public static extern double[] GetLoadedVehicleModels();
        [Name("getMaxStreamingObjects")] public static extern double GetMaxStreamingObjects();
        [Name("getMaxStreamingPeds")] public static extern double GetMaxStreamingPeds();
        [Name("getMaxStreamingPlayers")] public static extern double GetMaxStreamingPlayers();
        [Name("getMaxStreamingVehicles")] public static extern double GetMaxStreamingVehicles();
        [Name("getMeta")] public static extern dynamic GetMeta(string @key);
        [Name("getMetaKeys")] public static extern string[] GetMetaKeys();
        [Name("getMigrationDistance")] public static extern double GetMigrationDistance();
        [Name("getMigrationThreadCount")] public static extern double GetMigrationThreadCount();
        [Name("getMigrationTickRate")] public static extern double GetMigrationTickRate();
        [Name("getNativePeds")] public static extern NativePed[] GetNativePeds();
        [Name("getNativeVehicles")] public static extern NativeVehicle[] GetNativeVehicles();
        [Name("getNetTime")] public static extern double GetNetTime();
        [Name("getObjects")] public static extern GameObject[] GetObjects();
        [Template("Program.RuntimeApi.getPedModelInfoByHash(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic GetPedModelInfoByHash(object @model);
        [Name("getPeds")] public static extern dynamic[] GetPeds();
        [Name("getPlayer")] public static extern Player GetPlayer(double @id);
        [Name("getPlayerCount")] public static extern double GetPlayerCount();
        [Name("getPlayers")] public static extern Player[] GetPlayers();
        [Name("getPlayersInDimension")] public static extern Player[] GetPlayersInDimension(double @dimension);
        [Template("Program.RuntimeApi.getRemoteEventListeners(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic[] GetRemoteEventListeners(object @eventName);
        [Name("getRemoteEventListeners")] public static extern dynamic[] GetRemoteEventListeners();
        [Name("getResourceConfig")] public static extern dynamic GetResourceConfig(string @resourceName);
        [Name("getResourceConfig")] public static extern dynamic GetResourceConfig();
        [Name("getServerConfig")] public static extern dynamic GetServerConfig();
        [Name("getStreamerThreadCount")] public static extern double GetStreamerThreadCount();
        [Name("getStreamingDistance")] public static extern double GetStreamingDistance();
        [Name("getStreamingTickRate")] public static extern double GetStreamingTickRate();
        [Name("getSyncedMeta")] public static extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public static extern string[] GetSyncedMetaKeys();
        [Name("getSyncReceiveThreadCount")] public static extern double GetSyncReceiveThreadCount();
        [Name("getSyncSendThreadCount")] public static extern double GetSyncSendThreadCount();
        [Template("Program.RuntimeApi.getVehicleModelInfoByHash(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic GetVehicleModelInfoByHash(object @model);
        [Name("getVehicles")] public static extern VehicleRef[] GetVehicles();
        [Name("getVirtualEntities")] public static extern VirtualEntity[] GetVirtualEntities();
        [Name("getVoiceConnectionState")] public static extern double GetVoiceConnectionState();
        [Template("Program.RuntimeApi.getWeaponModelInfoByHash(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic GetWeaponModelInfoByHash(object @weapon);
        [Name("getWorldTime")] public static extern dynamic GetWorldTime();
        [Name("hasBenefit")] public static extern bool HasBenefit(double @benefit);
        [Name("hasGlobalMeta")] public static extern bool HasGlobalMeta(string @key);
        [Name("hash")] public static extern double Hash(string @name);
        [Name("hashServerPassword")] public static extern string HashServerPassword(string @password);
        [Name("hasMeta")] public static extern bool HasMeta(string @key);
        [Name("hasResource")] public static extern bool HasResource(string @resourceName);
        [Name("hasSyncedMeta")] public static extern bool HasSyncedMeta(string @key);
        [Name("nextTick"), ExpandParams] public static extern double NextTick(Delegate @handler, params object[] @args);
        [Name("off")] public static extern void Off(string @event, Delegate @handler);
        [Name("off")] public static extern void Off(Delegate @handler);
        [Name("offClient")] public static extern void OffClient(string @eventName, Delegate @handler);
        [Name("offClient")] public static extern void OffClient(Delegate @handler);
        [Template("Program.RuntimeApi.offRpc({0}, {1})")] public static extern void OffRpc(string @rpcName, Delegate @handler);
        [Template("Program.RuntimeApi.offRpc({0})")] public static extern void OffRpc(string @rpcName);
        [Name("on")] public static extern VarionEventHandle On(string @event, Delegate @handler);
        [Name("on")] public static extern VarionEventHandle On(Delegate @handler);
        [Name("once")] public static extern VarionEventHandle Once(string @event, Delegate @handler);
        [Name("once")] public static extern VarionEventHandle Once(Delegate @handler);
        [Name("onceClient")] public static extern VarionEventHandle OnceClient(string @eventName, Delegate @handler);
        [Name("onceClient")] public static extern VarionEventHandle OnceClient(Delegate @handler);
        [Name("onClient")] public static extern VarionEventHandle OnClient(string @eventName, Delegate @handler);
        [Name("onClient")] public static extern VarionEventHandle OnClient(Delegate @handler);
        [Template("Program.RuntimeApi.onRpc({0}, {1})")] public static extern void OnRpc(string @rpcName, Delegate @handler);
        [Template("Program.RuntimeApi.registerRayfireTarget({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, {4})")] public static extern void RegisterRayfireTarget(string @exactName, object @position, double @radius, double @dimension, bool @allowReports);
        [Template("Program.RuntimeApi.registerRayfireTarget({0}, Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern void RegisterRayfireTarget(string @exactName, object @position, double @radius, double @dimension);
        [Template("Program.RuntimeApi.registerRayfireTarget({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern void RegisterRayfireTarget(string @exactName, object @position, double @radius);
        [Template("Program.RuntimeApi.registerRayfireTarget({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void RegisterRayfireTarget(string @exactName, object @position);
        [Template("Program.RuntimeApi.registerWorldStateTarget(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}), {3}, {4})")] public static extern void RegisterWorldStateTarget(object @kind, object @subject, object @position, double @dimension, bool @allowClientReports);
        [Template("Program.RuntimeApi.registerWorldStateTarget(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}), {3})")] public static extern void RegisterWorldStateTarget(object @kind, object @subject, object @position, double @dimension);
        [Template("Program.RuntimeApi.registerWorldStateTarget(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern void RegisterWorldStateTarget(object @kind, object @subject, object @position);
        [Name("restartResource")] public static extern void RestartResource(string @resourceName);
        [Template("Program.RuntimeApi.setAmbientPopulation(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern void SetAmbientPopulation(object @mode, object @densities);
        [Template("Program.RuntimeApi.setAmbientPopulation(Program.RuntimeApi.csPlain({0}))")] public static extern void SetAmbientPopulation(object @mode);
        [Name("setAmbientPopulation")] public static extern void SetAmbientPopulation();
        [Name("setBlackout")] public static extern void SetBlackout(bool @enabled, bool @affectsVehicles);
        [Name("setBlackout")] public static extern void SetBlackout(bool @enabled);
        [Name("setClockRate")] public static extern void SetClockRate(double @gameSecondsPerRealSecond);
        [Name("setColShapeTickRate")] public static extern void SetColShapeTickRate(double @rate);
        [Name("setDateTime")] public static extern void SetDateTime(double @day, double @month, double @year, double @hour, double @minute, double @second);
        [Name("setDateTime")] public static extern void SetDateTime(double @day, double @month, double @year, double @hour, double @minute);
        [Template("Program.RuntimeApi.setDateTime(Program.RuntimeApi.csPlain({0}))")] public static extern void SetDateTime(object @date);
        [Template("Program.RuntimeApi.setDoorState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2}, Program.RuntimeApi.csPlain({3}), {4})")] public static extern void SetDoorState(object @doorHash, object @position, double @systemState, object @openRatio, double @dimension);
        [Template("Program.RuntimeApi.setDoorState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2}, Program.RuntimeApi.csPlain({3}))")] public static extern void SetDoorState(object @doorHash, object @position, double @systemState, object @openRatio);
        [Template("Program.RuntimeApi.setDoorState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2})")] public static extern void SetDoorState(object @doorHash, object @position, double @systemState);
        [Template("Program.RuntimeApi.setEntityLockdown(Program.RuntimeApi.csPlain({0}))")] public static extern void SetEntityLockdown(object @mode);
        [Template("Program.RuntimeApi.setEntityLockdown(Program.RuntimeApi.csPlain({0}), {1})")] public static extern void SetEntityLockdown(object @mode, double @dimension);
        [Template("Program.RuntimeApi.setGlassState({0}, Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern void SetGlassState(string @exactName, object @position, bool @broken, double @dimension);
        [Template("Program.RuntimeApi.setGlassState({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern void SetGlassState(string @exactName, object @position, bool @broken);
        [Template("Program.RuntimeApi.setGlassState({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void SetGlassState(string @exactName, object @position);
        [Template("Program.RuntimeApi.setGlobalMeta({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void SetGlobalMeta(string @key, object @value);
        [Template("Program.RuntimeApi.setGlobalMeta(Program.RuntimeApi.csPlain({0}))")] public static extern void SetGlobalMeta(object @values);
        [Name("setGravity")] public static extern void SetGravity(double @level);
        [Name("setInterval"), ExpandParams] public static extern double SetInterval(Delegate @handler, double @delay, params object[] @args);
        [Name("setInterval")] public static extern double SetInterval(Delegate @handler);
        [Template("Program.RuntimeApi.setMapObjectDestroyed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern void SetMapObjectDestroyed(object @model, object @position, double @radius, bool @destroyed);
        [Template("Program.RuntimeApi.setMapObjectDestroyed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2})")] public static extern void SetMapObjectDestroyed(object @model, object @position, double @radius);
        [Template("Program.RuntimeApi.setMapObjectDestroyed(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern void SetMapObjectDestroyed(object @model, object @position);
        [Name("setMaxStreamingObjects")] public static extern void SetMaxStreamingObjects(double @limit);
        [Name("setMaxStreamingPeds")] public static extern void SetMaxStreamingPeds(double @limit);
        [Name("setMaxStreamingPlayers")] public static extern void SetMaxStreamingPlayers(double @limit);
        [Name("setMaxStreamingVehicles")] public static extern void SetMaxStreamingVehicles(double @limit);
        [Template("Program.RuntimeApi.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void SetMeta(string @key, object @value);
        [Name("setMigrationDistance")] public static extern void SetMigrationDistance(double @distance);
        [Name("setMigrationThreadCount")] public static extern void SetMigrationThreadCount(double @count);
        [Name("setMigrationTickRate")] public static extern void SetMigrationTickRate(double @rate);
        [Name("setPassword")] public static extern void SetPassword(string @password);
        [Template("Program.RuntimeApi.setPropState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern void SetPropState(object @model, object @position, double @flags, double @dimension);
        [Template("Program.RuntimeApi.setPropState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2})")] public static extern void SetPropState(object @model, object @position, double @flags);
        [Template("Program.RuntimeApi.setPropState(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern void SetPropState(object @model, object @position);
        [Name("setRandomEventsSuppressed")] public static extern void SetRandomEventsSuppressed(bool @suppressed);
        [Name("setStreamerThreadCount")] public static extern void SetStreamerThreadCount(double @count);
        [Name("setStreamingDistance")] public static extern void SetStreamingDistance(double @distance);
        [Name("setStreamingTickRate")] public static extern void SetStreamingTickRate(double @rate);
        [Template("Program.RuntimeApi.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void SetSyncedMeta(string @key, object @value);
        [Name("setSyncReceiveThreadCount")] public static extern void SetSyncReceiveThreadCount(double @count);
        [Name("setSyncSendThreadCount")] public static extern void SetSyncSendThreadCount(double @count);
        [Name("setTime")] public static extern void SetTime(double @hour, double @minute, double @second);
        [Name("setTime")] public static extern void SetTime(double @hour, double @minute);
        [Name("setTimeout"), ExpandParams] public static extern double SetTimeout(Delegate @handler, double @delay, params object[] @args);
        [Name("setTimeout")] public static extern double SetTimeout(Delegate @handler);
        [Name("setTimeScale")] public static extern void SetTimeScale(double @scale);
        [Name("setTrafficLightCycle")] public static extern void SetTrafficLightCycle(double @greenMs, double @yellowMs);
        [Name("setTrafficLightsAuthoritative")] public static extern void SetTrafficLightsAuthoritative(bool @enabled);
        [Name("setVoiceExternal")] public static extern void SetVoiceExternal(string @host, double @port);
        [Name("setVoiceExternalPublic")] public static extern void SetVoiceExternalPublic(string @host, double @port);
        [Name("setWeather")] public static extern void SetWeather(double @weather, double @transitionMs);
        [Name("setWeather")] public static extern void SetWeather(double @weather);
        [Name("startResource")] public static extern void StartResource(string @resourceName);
        [Name("stopResource")] public static extern void StopResource(string @resourceName);
        [Name("stopServer")] public static extern void StopServer();
        [Name("stringToSHA256")] public static extern string StringToSHA256(string @value);
        [Name("time")] public static extern void Time(string @label);
        [Name("time")] public static extern void Time();
        [Name("timeEnd")] public static extern void TimeEnd(string @label);
        [Name("timeEnd")] public static extern void TimeEnd();
        [Name("toggleWorldProfiler")] public static extern void ToggleWorldProfiler(bool @state);
        [Template("Program.RuntimeApi.unregisterRayfireTarget({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern void UnregisterRayfireTarget(string @exactName, object @position, double @dimension);
        [Template("Program.RuntimeApi.unregisterRayfireTarget({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void UnregisterRayfireTarget(string @exactName, object @position);
    }

    [External, Name("Program.RuntimeApi.AmmoSpecialType")]
    public static class AmmoSpecialType
    {
        public const string Value0 = "None";
        public const string Value1 = "ArmorPiercing";
        public const string Value2 = "Explosive";
        public const string Value3 = "FullMetalJacket";
        public const string Value4 = "HollowPoint";
        public const string Value5 = "Incendiary";
        public const string Value6 = "Tracer";
        [Name("ArmorPiercing")] public static extern double ArmorPiercing { get; }
        [Name("Explosive")] public static extern double Explosive { get; }
        [Name("FullMetalJacket")] public static extern double FullMetalJacket { get; }
        [Name("HollowPoint")] public static extern double HollowPoint { get; }
        [Name("Incendiary")] public static extern double Incendiary { get; }
        [Name("None")] public static extern double None { get; }
        [Name("Tracer")] public static extern double Tracer { get; }
    }

    [External, Name("Program.RuntimeApi.AudioCategories")]
    public static class AudioCategories
    {
        [Name("Ambience")] public static extern string Ambience { get; }
        [Name("AmbienceBirds")] public static extern string AmbienceBirds { get; }
        [Name("AmbienceCollectables")] public static extern string AmbienceCollectables { get; }
        [Name("AmbienceGeneral")] public static extern string AmbienceGeneral { get; }
        [Name("AmbienceIndustrial")] public static extern string AmbienceIndustrial { get; }
        [Name("AmbienceInsects")] public static extern string AmbienceInsects { get; }
        [Name("AmbienceMusic")] public static extern string AmbienceMusic { get; }
        [Name("AmbienceSpeech")] public static extern string AmbienceSpeech { get; }
        [Name("AmbienceWeather")] public static extern string AmbienceWeather { get; }
        [Name("AnimalsFootsteps")] public static extern string AnimalsFootsteps { get; }
        [Name("Collisions")] public static extern string Collisions { get; }
        [Name("CollisionsCloth")] public static extern string CollisionsCloth { get; }
        [Name("CollisionsGlass")] public static extern string CollisionsGlass { get; }
        [Name("CollisionsLouder")] public static extern string CollisionsLouder { get; }
        [Name("CollisionsScripted")] public static extern string CollisionsScripted { get; }
        [Name("CollisionsVehiclesGlass")] public static extern string CollisionsVehiclesGlass { get; }
        [Name("Cutscenes")] public static extern string Cutscenes { get; }
        [Name("Doors")] public static extern string Doors { get; }
        [Name("DoorsLoud")] public static extern string DoorsLoud { get; }
        [Name("Fire")] public static extern string Fire { get; }
        [Name("FireLouder")] public static extern string FireLouder { get; }
        [Name("FrontendGameLoud")] public static extern string FrontendGameLoud { get; }
        [Name("FrontendMenu")] public static extern string FrontendMenu { get; }
        [Name("FrontendMenuLoud")] public static extern string FrontendMenuLoud { get; }
        [Name("FrontendRadio")] public static extern string FrontendRadio { get; }
        [Name("GameWorld")] public static extern string GameWorld { get; }
        [Name("HUD")] public static extern string HUD { get; }
        [Name("InteractiveMusic")] public static extern string InteractiveMusic { get; }
        [Name("Melee")] public static extern string Melee { get; }
        [Name("Music")] public static extern string Music { get; }
        [Name("MusicLoading")] public static extern string MusicLoading { get; }
        [Name("Peds")] public static extern string Peds { get; }
        [Name("PedsClothing")] public static extern string PedsClothing { get; }
        [Name("PedsCollisions")] public static extern string PedsCollisions { get; }
        [Name("PedsCollisionsLoud")] public static extern string PedsCollisionsLoud { get; }
        [Name("PedsWind")] public static extern string PedsWind { get; }
        [Name("Radio")] public static extern string Radio { get; }
        [Name("Score")] public static extern string Score { get; }
        [Name("Scripted")] public static extern string Scripted { get; }
        [Name("ScriptedAlarms")] public static extern string ScriptedAlarms { get; }
        [Name("ScriptedLouder")] public static extern string ScriptedLouder { get; }
        [Name("ScriptedTV")] public static extern string ScriptedTV { get; }
        [Name("Speech")] public static extern string Speech { get; }
        [Name("SpeechAmbient")] public static extern string SpeechAmbient { get; }
        [Name("SpeechBreathing")] public static extern string SpeechBreathing { get; }
        [Name("SpeechPain")] public static extern string SpeechPain { get; }
        [Name("SpeechScripted")] public static extern string SpeechScripted { get; }
        [Name("Underwater")] public static extern string Underwater { get; }
        [Name("UnderwaterLoud")] public static extern string UnderwaterLoud { get; }
        [Name("UnderwaterMuted")] public static extern string UnderwaterMuted { get; }
        [Name("UnderwaterSwimming")] public static extern string UnderwaterSwimming { get; }
        [Name("Vehicles")] public static extern string Vehicles { get; }
        [Name("VehiclesBicycles")] public static extern string VehiclesBicycles { get; }
        [Name("VehiclesBicyclesMechanical")] public static extern string VehiclesBicyclesMechanical { get; }
        [Name("VehiclesBoatsEngines")] public static extern string VehiclesBoatsEngines { get; }
        [Name("VehiclesBoatsWater")] public static extern string VehiclesBoatsWater { get; }
        [Name("VehiclesBrakes")] public static extern string VehiclesBrakes { get; }
        [Name("VehiclesCarBy")] public static extern string VehiclesCarBy { get; }
        [Name("VehiclesChassisRattle")] public static extern string VehiclesChassisRattle { get; }
        [Name("VehiclesDoors")] public static extern string VehiclesDoors { get; }
        [Name("VehiclesEnginesCooling")] public static extern string VehiclesEnginesCooling { get; }
        [Name("VehiclesEnginesDamage")] public static extern string VehiclesEnginesDamage { get; }
        [Name("VehiclesEnginesIgnition")] public static extern string VehiclesEnginesIgnition { get; }
        [Name("VehiclesEnginesIntake")] public static extern string VehiclesEnginesIntake { get; }
        [Name("VehiclesEnginesLoud")] public static extern string VehiclesEnginesLoud { get; }
        [Name("VehiclesEnginesReflections")] public static extern string VehiclesEnginesReflections { get; }
        [Name("VehiclesEnginesStartup")] public static extern string VehiclesEnginesStartup { get; }
        [Name("VehiclesExtrasLoud")] public static extern string VehiclesExtrasLoud { get; }
        [Name("VehiclesHelis")] public static extern string VehiclesHelis { get; }
        [Name("VehiclesHelisDistant")] public static extern string VehiclesHelisDistant { get; }
        [Name("VehiclesHorns")] public static extern string VehiclesHorns { get; }
        [Name("VehiclesHornsLoud")] public static extern string VehiclesHornsLoud { get; }
        [Name("VehiclesPlanes")] public static extern string VehiclesPlanes { get; }
        [Name("VehiclesPlanesClose")] public static extern string VehiclesPlanesClose { get; }
        [Name("VehiclesPlanesDistant")] public static extern string VehiclesPlanesDistant { get; }
        [Name("VehiclesPlanesExtras")] public static extern string VehiclesPlanesExtras { get; }
        [Name("VehiclesPlanesJet")] public static extern string VehiclesPlanesJet { get; }
        [Name("VehiclesPlanesProp")] public static extern string VehiclesPlanesProp { get; }
        [Name("VehiclesSirens")] public static extern string VehiclesSirens { get; }
        [Name("VehiclesSuspension")] public static extern string VehiclesSuspension { get; }
        [Name("VehiclesTrain")] public static extern string VehiclesTrain { get; }
        [Name("VehiclesTrainBrakes")] public static extern string VehiclesTrainBrakes { get; }
        [Name("VehiclesTrainCarriage")] public static extern string VehiclesTrainCarriage { get; }
        [Name("VehiclesTrainClack")] public static extern string VehiclesTrainClack { get; }
        [Name("VehiclesWheels")] public static extern string VehiclesWheels { get; }
        [Name("VehiclesWheelsLoud")] public static extern string VehiclesWheelsLoud { get; }
        [Name("VehiclesWheelsSkids")] public static extern string VehiclesWheelsSkids { get; }
        [Name("Water")] public static extern string Water { get; }
        [Name("WaterLoud")] public static extern string WaterLoud { get; }
        [Name("WaterOcean")] public static extern string WaterOcean { get; }
        [Name("WaterRiver")] public static extern string WaterRiver { get; }
        [Name("WaterSwimming")] public static extern string WaterSwimming { get; }
        [Name("Weapons")] public static extern string Weapons { get; }
        [Name("WeaponsExplosions")] public static extern string WeaponsExplosions { get; }
        [Name("WeaponsExplosionsLoud")] public static extern string WeaponsExplosionsLoud { get; }
        [Name("WeaponsGuns")] public static extern string WeaponsGuns { get; }
        [Name("Weather")] public static extern string Weather { get; }
        [Name("WeatherRain")] public static extern string WeatherRain { get; }
        [Name("WeatherRainHeavy")] public static extern string WeatherRainHeavy { get; }
        [Name("WeatherRainProps")] public static extern string WeatherRainProps { get; }
        [Name("WeatherThunder")] public static extern string WeatherThunder { get; }
        [Name("WeatherWind")] public static extern string WeatherWind { get; }
        [Name("WeatherWindFoliage")] public static extern string WeatherWindFoliage { get; }
        [Name("x011F1827")] public static extern string X011F1827 { get; }
        [Name("x01E27C7E")] public static extern string X01E27C7E { get; }
        [Name("x02C7B342")] public static extern string X02C7B342 { get; }
        [Name("x03D39751")] public static extern string X03D39751 { get; }
        [Name("x044986F4")] public static extern string X044986F4 { get; }
        [Name("x05403EE1")] public static extern string X05403EE1 { get; }
        [Name("x05D22F30")] public static extern string X05D22F30 { get; }
        [Name("x0607FDB8")] public static extern string X0607FDB8 { get; }
        [Name("x0BE5A8C0")] public static extern string X0BE5A8C0 { get; }
        [Name("x0D3C9D38")] public static extern string X0D3C9D38 { get; }
        [Name("x0E212957")] public static extern string X0E212957 { get; }
        [Name("x0E4CF672")] public static extern string X0E4CF672 { get; }
        [Name("x11034592")] public static extern string X11034592 { get; }
        [Name("x11D52176")] public static extern string X11D52176 { get; }
        [Name("x1C507071")] public static extern string X1C507071 { get; }
        [Name("x1E51E02F")] public static extern string X1E51E02F { get; }
        [Name("x1F418253")] public static extern string X1F418253 { get; }
        [Name("x1FF21B89")] public static extern string X1FF21B89 { get; }
        [Name("x20230050")] public static extern string X20230050 { get; }
        [Name("x25E385A7")] public static extern string X25E385A7 { get; }
        [Name("x266E012E")] public static extern string X266E012E { get; }
        [Name("x291E7FD7")] public static extern string X291E7FD7 { get; }
        [Name("x2BA33BE9")] public static extern string X2BA33BE9 { get; }
        [Name("x2EED1D0A")] public static extern string X2EED1D0A { get; }
        [Name("x2F34D6FC")] public static extern string X2F34D6FC { get; }
        [Name("x31A9A815")] public static extern string X31A9A815 { get; }
        [Name("x32157574")] public static extern string X32157574 { get; }
        [Name("x368CC071")] public static extern string X368CC071 { get; }
        [Name("x3874EB6C")] public static extern string X3874EB6C { get; }
        [Name("x39736A51")] public static extern string X39736A51 { get; }
        [Name("x3A52AFA3")] public static extern string X3A52AFA3 { get; }
        [Name("x3AA35DEF")] public static extern string X3AA35DEF { get; }
        [Name("x3C496EED")] public static extern string X3C496EED { get; }
        [Name("x3EB27392")] public static extern string X3EB27392 { get; }
        [Name("x3F6594E4")] public static extern string X3F6594E4 { get; }
        [Name("x414231B5")] public static extern string X414231B5 { get; }
        [Name("x41ACDDFF")] public static extern string X41ACDDFF { get; }
        [Name("x44E21C90")] public static extern string X44E21C90 { get; }
        [Name("x45EB536F")] public static extern string X45EB536F { get; }
        [Name("x4E8BCAED")] public static extern string X4E8BCAED { get; }
        [Name("x4FFD9CA5")] public static extern string X4FFD9CA5 { get; }
        [Name("x52BA33D4")] public static extern string X52BA33D4 { get; }
        [Name("x53B27328")] public static extern string X53B27328 { get; }
        [Name("x585863F0")] public static extern string X585863F0 { get; }
        [Name("x5A6165D9")] public static extern string X5A6165D9 { get; }
        [Name("x6244F855")] public static extern string X6244F855 { get; }
        [Name("x63614939")] public static extern string X63614939 { get; }
        [Name("x639A44A4")] public static extern string X639A44A4 { get; }
        [Name("x6805AAC2")] public static extern string X6805AAC2 { get; }
        [Name("x6A3DD9A1")] public static extern string X6A3DD9A1 { get; }
        [Name("x6C742462")] public static extern string X6C742462 { get; }
        [Name("x6D867E97")] public static extern string X6D867E97 { get; }
        [Name("x6F56A5DC")] public static extern string X6F56A5DC { get; }
        [Name("x75FB2B65")] public static extern string X75FB2B65 { get; }
        [Name("x781669E6")] public static extern string X781669E6 { get; }
        [Name("x7A6F1418")] public static extern string X7A6F1418 { get; }
        [Name("x80722AAA")] public static extern string X80722AAA { get; }
        [Name("x85B8BFD4")] public static extern string X85B8BFD4 { get; }
        [Name("x85DBC375")] public static extern string X85DBC375 { get; }
        [Name("x864AAAB9")] public static extern string X864AAAB9 { get; }
        [Name("x88EEAE72")] public static extern string X88EEAE72 { get; }
        [Name("x8A91FE75")] public static extern string X8A91FE75 { get; }
        [Name("x9205C7A1")] public static extern string X9205C7A1 { get; }
        [Name("x933E72C3")] public static extern string X933E72C3 { get; }
        [Name("x94821026")] public static extern string X94821026 { get; }
        [Name("x9748F077")] public static extern string X9748F077 { get; }
        [Name("x992F6CB7")] public static extern string X992F6CB7 { get; }
        [Name("x9B60B77E")] public static extern string X9B60B77E { get; }
        [Name("x9C6A4771")] public static extern string X9C6A4771 { get; }
        [Name("xA4D158B0")] public static extern string XA4D158B0 { get; }
        [Name("xA6A84701")] public static extern string XA6A84701 { get; }
        [Name("xA6DA13DC")] public static extern string XA6DA13DC { get; }
        [Name("xA95BF404")] public static extern string XA95BF404 { get; }
        [Name("xAA0678B2")] public static extern string XAA0678B2 { get; }
        [Name("xAC3F546D")] public static extern string XAC3F546D { get; }
        [Name("xACA58232")] public static extern string XACA58232 { get; }
        [Name("xB2681B31")] public static extern string XB2681B31 { get; }
        [Name("xB421C2DC")] public static extern string XB421C2DC { get; }
        [Name("xB4C14B9C")] public static extern string XB4C14B9C { get; }
        [Name("xB607457F")] public static extern string XB607457F { get; }
        [Name("xB9CB44C7")] public static extern string XB9CB44C7 { get; }
        [Name("xBAD598C7")] public static extern string XBAD598C7 { get; }
        [Name("xBC11E471")] public static extern string XBC11E471 { get; }
        [Name("xBC72B5EB")] public static extern string XBC72B5EB { get; }
        [Name("xBCE6F3E0")] public static extern string XBCE6F3E0 { get; }
        [Name("xBF162C33")] public static extern string XBF162C33 { get; }
        [Name("xC4872161")] public static extern string XC4872161 { get; }
        [Name("xC701057A")] public static extern string XC701057A { get; }
        [Name("xC7D71D61")] public static extern string XC7D71D61 { get; }
        [Name("xC8B2D787")] public static extern string XC8B2D787 { get; }
        [Name("xCB2382B4")] public static extern string XCB2382B4 { get; }
        [Name("xCD3365DE")] public static extern string XCD3365DE { get; }
        [Name("xCFF0C1C2")] public static extern string XCFF0C1C2 { get; }
        [Name("xD2626419")] public static extern string XD2626419 { get; }
        [Name("xD3594A47")] public static extern string XD3594A47 { get; }
        [Name("xD4AE89CA")] public static extern string XD4AE89CA { get; }
        [Name("xD59675EA")] public static extern string XD59675EA { get; }
        [Name("xDA38F55D")] public static extern string XDA38F55D { get; }
        [Name("xDCA3CC61")] public static extern string XDCA3CC61 { get; }
        [Name("xDF9CFFD4")] public static extern string XDF9CFFD4 { get; }
        [Name("xE3FAF7D3")] public static extern string XE3FAF7D3 { get; }
        [Name("xE86DF43F")] public static extern string XE86DF43F { get; }
        [Name("xE8C16DEA")] public static extern string XE8C16DEA { get; }
        [Name("xEA1277B9")] public static extern string XEA1277B9 { get; }
        [Name("xEA185B02")] public static extern string XEA185B02 { get; }
        [Name("xEB0390D7")] public static extern string XEB0390D7 { get; }
        [Name("xEB0865AB")] public static extern string XEB0865AB { get; }
        [Name("xED39E59D")] public static extern string XED39E59D { get; }
        [Name("xF05AAEDD")] public static extern string XF05AAEDD { get; }
        [Name("xF0E66096")] public static extern string XF0E66096 { get; }
        [Name("xF1754C85")] public static extern string XF1754C85 { get; }
        [Name("xF2C3426E")] public static extern string XF2C3426E { get; }
        [Name("xF3196F77")] public static extern string XF3196F77 { get; }
        [Name("xF48DE3B3")] public static extern string XF48DE3B3 { get; }
        [Name("xF4908CAD")] public static extern string XF4908CAD { get; }
        [Name("xF4FABC2A")] public static extern string XF4FABC2A { get; }
        [Name("xF7954E76")] public static extern string XF7954E76 { get; }
        [Name("xF7C35252")] public static extern string XF7C35252 { get; }
        [Name("xF841C9F9")] public static extern string XF841C9F9 { get; }
        [Name("xF846B110")] public static extern string XF846B110 { get; }
        [Name("xFB40B82B")] public static extern string XFB40B82B { get; }
        [Name("xFDB42EDF")] public static extern string XFDB42EDF { get; }
        [Name("xFF7A0598")] public static extern string XFF7A0598 { get; }
    }

    [External, Name("Program.RuntimeApi.BaseObjectFilterType")]
    public static class BaseObjectFilterType
    {
        [Name("Object")] public static extern double GameObject { get; }
        [Name("Ped")] public static extern double Ped { get; }
        [Name("Player")] public static extern double Player { get; }
        [Name("Vehicle")] public static extern double Vehicle { get; }
        [Name("VirtualEntity")] public static extern double VirtualEntity { get; }
    }

    [External, Name("Program.RuntimeApi.BaseObjectType")]
    public static class BaseObjectType
    {
        public const string Value0 = "Player";
        public const string Value1 = "Vehicle";
        public const string Value10 = "HttpClient";
        public const string Value11 = "Audio";
        public const string Value12 = "AudioOutput";
        public const string Value13 = "AudioOutputWorld";
        public const string Value14 = "AudioOutputAttached";
        public const string Value15 = "AudioOutputFrontend";
        public const string Value16 = "RmlElement";
        public const string Value17 = "RmlDocument";
        public const string Value18 = "LocalPlayer";
        public const string Value19 = "LocalObject";
        public const string Value2 = "Ped";
        public const string Value20 = "VirtualEntity";
        public const string Value21 = "VirtualEntityGroup";
        public const string Value22 = "Marker";
        public const string Value23 = "TextLabel";
        public const string Value24 = "LocalPed";
        public const string Value25 = "LocalVehicle";
        public const string Value26 = "AudioFilter";
        public const string Value27 = "ConnectionInfo";
        public const string Value28 = "CustomTexture";
        public const string Value29 = "Font";
        public const string Value3 = "Object";
        public const string Value30 = "Size";
        public const string Value4 = "Blip";
        public const string Value5 = "WebView";
        public const string Value6 = "VoiceChannel";
        public const string Value7 = "Colshape";
        public const string Value8 = "Checkpoint";
        public const string Value9 = "WebSocketClient";
        [Name("Audio")] public static extern double Audio { get; }
        [Name("AudioFilter")] public static extern double AudioFilter { get; }
        [Name("AudioOutput")] public static extern double AudioOutput { get; }
        [Name("AudioOutputAttached")] public static extern double AudioOutputAttached { get; }
        [Name("AudioOutputFrontend")] public static extern double AudioOutputFrontend { get; }
        [Name("AudioOutputWorld")] public static extern double AudioOutputWorld { get; }
        [Name("Blip")] public static extern double Blip { get; }
        [Name("Checkpoint")] public static extern double Checkpoint { get; }
        [Name("Colshape")] public static extern double Colshape { get; }
        [Name("ConnectionInfo")] public static extern double ConnectionInfo { get; }
        [Name("CustomTexture")] public static extern double CustomTexture { get; }
        [Name("Font")] public static extern double Font { get; }
        [Name("HttpClient")] public static extern double HttpClient { get; }
        [Name("LocalObject")] public static extern double LocalObject { get; }
        [Name("LocalPed")] public static extern double LocalPed { get; }
        [Name("LocalPlayer")] public static extern double LocalPlayer { get; }
        [Name("LocalVehicle")] public static extern double LocalVehicle { get; }
        [Name("Marker")] public static extern double Marker { get; }
        [Name("Object")] public static extern double GameObject { get; }
        [Name("Ped")] public static extern double Ped { get; }
        [Name("Player")] public static extern double Player { get; }
        [Name("RmlDocument")] public static extern double RmlDocument { get; }
        [Name("RmlElement")] public static extern double RmlElement { get; }
        [Name("Size")] public static extern double Size { get; }
        [Name("TextLabel")] public static extern double TextLabel { get; }
        [Name("Vehicle")] public static extern double Vehicle { get; }
        [Name("VirtualEntity")] public static extern double VirtualEntity { get; }
        [Name("VirtualEntityGroup")] public static extern double VirtualEntityGroup { get; }
        [Name("VoiceChannel")] public static extern double VoiceChannel { get; }
        [Name("WebSocketClient")] public static extern double WebSocketClient { get; }
        [Name("WebView")] public static extern double WebView { get; }
    }

    [External, Name("Program.RuntimeApi.Benefit")]
    public static class Benefit
    {
        public const string Value0 = "None";
        public const string Value1 = "CloudAuth";
        [Name("CloudAuth")] public static extern double CloudAuth { get; }
        [Name("None")] public static extern double None { get; }
    }

    [External, Name("Program.RuntimeApi.BlipColor")]
    public static class BlipColor
    {
        public const string Value0 = "White";
        public const string Value1 = "Red";
        public const string Value10 = "LightBrown";
        public const string Value11 = "LightGreen";
        public const string Value12 = "LightBlue";
        public const string Value13 = "LightPurple";
        public const string Value14 = "DarkPurple";
        public const string Value15 = "Cyan";
        public const string Value16 = "LightYellow";
        public const string Value17 = "Organe";
        public const string Value19 = "DarkPink";
        public const string Value2 = "Green";
        public const string Value20 = "GraniteGreen";
        public const string Value21 = "DarkBrown";
        public const string Value22 = "LightGray";
        public const string Value23 = "LightPink";
        public const string Value24 = "LemonGreen";
        public const string Value25 = "ForestGreen";
        public const string Value26 = "ElectricBlue";
        public const string Value27 = "BrightPurple";
        public const string Value28 = "DarkYellow";
        public const string Value3 = "Blue";
        public const string Value30 = "DarkCyan";
        public const string Value36 = "Beige";
        public const string Value40 = "DarkGray";
        public const string Value41 = "PinkRed";
        public const string Value46 = "Gold";
        public const string Value47 = "Orange";
        public const string Value48 = "BrilliantRose";
        public const string Value5 = "Yellow";
        public const string Value50 = "MediumPurple";
        public const string Value51 = "Salmon";
        public const string Value52 = "DarkGreen";
        public const string Value53 = "BlizzardBlue";
        public const string Value54 = "OracleBlue";
        public const string Value55 = "Silver";
        public const string Value58 = "EastBay";
        public const string Value6 = "LightRed";
        public const string Value60 = "YellowOrange";
        public const string Value61 = "MulberryPink";
        public const string Value62 = "AltoGray";
        public const string Value63 = "JellyBeanBlue";
        public const string Value64 = "DarkOrange";
        public const string Value65 = "Mamba";
        public const string Value7 = "Violet";
        public const string Value72 = "TransparentBlack";
        public const string Value76 = "DeepRed";
        public const string Value79 = "TransparentRed";
        public const string Value8 = "Pink";
        public const string Value80 = "TransparentBlue";
        public const string Value83 = "Purple";
        public const string Value9 = "LightOrange";
        [Name("AltoGray")] public static extern double AltoGray { get; }
        [Name("Beige")] public static extern double Beige { get; }
        [Name("BlizzardBlue")] public static extern double BlizzardBlue { get; }
        [Name("Blue")] public static extern double Blue { get; }
        [Name("BrightPurple")] public static extern double BrightPurple { get; }
        [Name("BrilliantRose")] public static extern double BrilliantRose { get; }
        [Name("Cyan")] public static extern double Cyan { get; }
        [Name("DarkBrown")] public static extern double DarkBrown { get; }
        [Name("DarkCyan")] public static extern double DarkCyan { get; }
        [Name("DarkGray")] public static extern double DarkGray { get; }
        [Name("DarkGreen")] public static extern double DarkGreen { get; }
        [Name("DarkOrange")] public static extern double DarkOrange { get; }
        [Name("DarkPink")] public static extern double DarkPink { get; }
        [Name("DarkPurple")] public static extern double DarkPurple { get; }
        [Name("DarkYellow")] public static extern double DarkYellow { get; }
        [Name("DeepRed")] public static extern double DeepRed { get; }
        [Name("EastBay")] public static extern double EastBay { get; }
        [Name("ElectricBlue")] public static extern double ElectricBlue { get; }
        [Name("ForestGreen")] public static extern double ForestGreen { get; }
        [Name("Gold")] public static extern double Gold { get; }
        [Name("GraniteGreen")] public static extern double GraniteGreen { get; }
        [Name("Green")] public static extern double Green { get; }
        [Name("JellyBeanBlue")] public static extern double JellyBeanBlue { get; }
        [Name("LemonGreen")] public static extern double LemonGreen { get; }
        [Name("LightBlue")] public static extern double LightBlue { get; }
        [Name("LightBrown")] public static extern double LightBrown { get; }
        [Name("LightGray")] public static extern double LightGray { get; }
        [Name("LightGreen")] public static extern double LightGreen { get; }
        [Name("LightOrange")] public static extern double LightOrange { get; }
        [Name("LightPink")] public static extern double LightPink { get; }
        [Name("LightPurple")] public static extern double LightPurple { get; }
        [Name("LightRed")] public static extern double LightRed { get; }
        [Name("LightYellow")] public static extern double LightYellow { get; }
        [Name("Mamba")] public static extern double Mamba { get; }
        [Name("MediumPurple")] public static extern double MediumPurple { get; }
        [Name("MulberryPink")] public static extern double MulberryPink { get; }
        [Name("OracleBlue")] public static extern double OracleBlue { get; }
        [Name("Orange")] public static extern double Orange { get; }
        [Name("Organe")] public static extern double Organe { get; }
        [Name("Pink")] public static extern double Pink { get; }
        [Name("PinkRed")] public static extern double PinkRed { get; }
        [Name("Purple")] public static extern double Purple { get; }
        [Name("Red")] public static extern double Red { get; }
        [Name("Salmon")] public static extern double Salmon { get; }
        [Name("Silver")] public static extern double Silver { get; }
        [Name("TransparentBlack")] public static extern double TransparentBlack { get; }
        [Name("TransparentBlue")] public static extern double TransparentBlue { get; }
        [Name("TransparentRed")] public static extern double TransparentRed { get; }
        [Name("Violet")] public static extern double Violet { get; }
        [Name("White")] public static extern double White { get; }
        [Name("Yellow")] public static extern double Yellow { get; }
        [Name("YellowOrange")] public static extern double YellowOrange { get; }
    }

    [External, Name("Program.RuntimeApi.BlipSprite")]
    public static class BlipSprite
    {
        public const string Value0 = "Higher";
        public const string Value1 = "Lower";
        public const string Value10 = "WeaponHigher";
        public const string Value100 = "CarWash";
        public const string Value102 = "ComedyClub";
        public const string Value103 = "Darts";
        public const string Value104 = "DocksHeist";
        public const string Value105 = "FbiHeist";
        public const string Value106 = "FbiOfficersStrand";
        public const string Value107 = "FinaleBankHeist";
        public const string Value108 = "FinancierStrand";
        public const string Value109 = "Golf";
        public const string Value11 = "WeaponLower";
        public const string Value110 = "GunShop";
        public const string Value111 = "InternetCafe";
        public const string Value112 = "MichaelFamilyExile";
        public const string Value113 = "NiceHouseHeist";
        public const string Value114 = "RandomFemale";
        public const string Value115 = "RandomMale";
        public const string Value118 = "RuralBankHeist";
        public const string Value119 = "ShootingRange";
        public const string Value12 = "HigherAI";
        public const string Value120 = "SolomonStrand";
        public const string Value121 = "StripClub";
        public const string Value122 = "Tennis";
        public const string Value123 = "TrevorFamilyExile";
        public const string Value124 = "MichaelTrevorFamily";
        public const string Value126 = "Triathlon";
        public const string Value127 = "OffRoadRacing";
        public const string Value128 = "GangCops";
        public const string Value129 = "GangMexicans";
        public const string Value13 = "LowerAI";
        public const string Value130 = "GangBikers";
        public const string Value133 = "SnitchRed";
        public const string Value134 = "CriminalCuffKeys";
        public const string Value135 = "Cinema";
        public const string Value136 = "MusicVenue";
        public const string Value137 = "PoliceStationBlue";
        public const string Value138 = "Airport";
        public const string Value139 = "CriminalSavedVehicle";
        public const string Value14 = "PoliceHeliSpin";
        public const string Value140 = "WeedStash";
        public const string Value141 = "Hunting";
        public const string Value142 = "Pool";
        public const string Value143 = "ObjectiveBlue";
        public const string Value144 = "ObjectiveGreen";
        public const string Value145 = "ObjectiveRed";
        public const string Value146 = "ObjectiveYellow";
        public const string Value147 = "ArmsDealing";
        public const string Value148 = "MPFriend";
        public const string Value149 = "CelebrityTheft";
        public const string Value15 = "PolicePlaneMove";
        public const string Value150 = "WeaponAssaultRifle";
        public const string Value151 = "WeaponBat";
        public const string Value152 = "WeaponGrenade";
        public const string Value153 = "WeaponHealth";
        public const string Value154 = "WeaponKnife";
        public const string Value155 = "WeaponMolotov";
        public const string Value156 = "WeaponPistol";
        public const string Value157 = "WeaponRocket";
        public const string Value158 = "WeaponShotgun";
        public const string Value159 = "WeaponSmg";
        public const string Value160 = "WeaponSniper";
        public const string Value161 = "MPNoise";
        public const string Value162 = "PointOfInterest";
        public const string Value163 = "Passive";
        public const string Value164 = "UsingMenu";
        public const string Value171 = "GangCopsPartner";
        public const string Value173 = "WeaponMinigun";
        public const string Value175 = "WeaponArmour";
        public const string Value176 = "PropertyTakeover";
        public const string Value177 = "GangMexicansHighlight";
        public const string Value178 = "GangBikersHighlight";
        public const string Value179 = "TriathlonCycling";
        public const string Value180 = "TriathlonSwimming";
        public const string Value181 = "PropertyTakeoverBikers";
        public const string Value182 = "PropertyTakeoverCops";
        public const string Value183 = "PropertyTakeoverVagos";
        public const string Value184 = "Camera";
        public const string Value185 = "CentreRed";
        public const string Value186 = "HandcuffKeysBikers";
        public const string Value187 = "HandcuffKeysVagos";
        public const string Value188 = "HandcuffsClosedBikers";
        public const string Value189 = "HandcuffsClosedVagos";
        public const string Value192 = "CameraBadger";
        public const string Value193 = "CameraFacade";
        public const string Value194 = "CameraIfruit";
        public const string Value197 = "Yoga";
        public const string Value198 = "Taxi";
        public const string Value2 = "PolicePed";
        public const string Value205 = "Shrink";
        public const string Value206 = "Epsilon";
        public const string Value207 = "FinancierStrandGrey";
        public const string Value208 = "TrevorFamilyGrey";
        public const string Value209 = "TrevorFamilyRed";
        public const string Value210 = "FranklinFamilyGrey";
        public const string Value211 = "FranklinFamilyBlue";
        public const string Value212 = "FranklinA";
        public const string Value213 = "FranklinB";
        public const string Value214 = "FranklinC";
        public const string Value225 = "GangVehicle";
        public const string Value226 = "GangVehicleBikers";
        public const string Value227 = "GangVehicleCops";
        public const string Value228 = "GangVehicleVagos";
        public const string Value229 = "Guncar";
        public const string Value230 = "DrivingBikers";
        public const string Value231 = "DrivingCops";
        public const string Value232 = "DrivingVagos";
        public const string Value233 = "GangCopsHighlight";
        public const string Value234 = "ShieldBikers";
        public const string Value235 = "ShieldCops";
        public const string Value236 = "ShieldVagos";
        public const string Value237 = "CustodyBikers";
        public const string Value238 = "CustodyVagos";
        public const string Value251 = "ArmsDealingAir";
        public const string Value252 = "PlayerStateArrested";
        public const string Value253 = "PlayerStateCustody";
        public const string Value254 = "PlayerStateDriving";
        public const string Value255 = "PlayerStateKeyholder";
        public const string Value256 = "PlayerStatePartner";
        public const string Value262 = "Ztype";
        public const string Value263 = "Stinger";
        public const string Value264 = "Packer";
        public const string Value265 = "Monroe";
        public const string Value266 = "Fairground";
        public const string Value267 = "Property";
        public const string Value268 = "GangHighlight";
        public const string Value269 = "Altruist";
        public const string Value27 = "MPCrew";
        public const string Value270 = "AI";
        public const string Value271 = "OnMission";
        public const string Value272 = "CashPickup";
        public const string Value273 = "Chop";
        public const string Value274 = "Dead";
        public const string Value275 = "TerritoryLocked";
        public const string Value276 = "CashLost";
        public const string Value277 = "CashVagos";
        public const string Value278 = "CashCops";
        public const string Value279 = "Hooker";
        public const string Value28 = "MPFriendlies";
        public const string Value280 = "Friend";
        public const string Value281 = "Mission2to4";
        public const string Value282 = "Mission2to8";
        public const string Value283 = "Mission2to12";
        public const string Value284 = "Mission2to16";
        public const string Value285 = "CustodyDropOff";
        public const string Value286 = "OnMissionCops";
        public const string Value287 = "OnMissionLost";
        public const string Value288 = "OnMissionVagos";
        public const string Value289 = "CriminalCarStealCops";
        public const string Value290 = "CriminalCarStealBikers";
        public const string Value291 = "CriminalCarStealVagos";
        public const string Value292 = "BandStrand";
        public const string Value293 = "SimeonFamily";
        public const string Value294 = "Mission1";
        public const string Value295 = "Mission2";
        public const string Value296 = "FriendDarts";
        public const string Value297 = "FriendComedyClub";
        public const string Value298 = "FriendCinema";
        public const string Value299 = "FriendTennis";
        public const string Value3 = "WantedRadius";
        public const string Value300 = "FriendStripClub";
        public const string Value301 = "FriendLiveMusic";
        public const string Value302 = "FriendGolf";
        public const string Value303 = "BountyHit";
        public const string Value304 = "UgcMission";
        public const string Value305 = "Horde";
        public const string Value306 = "CrateDrop";
        public const string Value307 = "PlaneDrop";
        public const string Value308 = "Sub";
        public const string Value309 = "Race";
        public const string Value310 = "Deathmatch";
        public const string Value311 = "ArmWrestling";
        public const string Value312 = "Mission1to2";
        public const string Value313 = "ShootingRangeGunShop";
        public const string Value314 = "RaceAir";
        public const string Value315 = "RaceLand";
        public const string Value316 = "RaceSea";
        public const string Value317 = "Tow";
        public const string Value318 = "Garbage";
        public const string Value319 = "Drill";
        public const string Value320 = "Spikes";
        public const string Value321 = "Firetruck";
        public const string Value322 = "Minigun2";
        public const string Value323 = "Bugstar";
        public const string Value324 = "Submarine";
        public const string Value325 = "Chinook";
        public const string Value326 = "GetawayCar";
        public const string Value327 = "MissionBikers1";
        public const string Value328 = "MissionBikers1to2";
        public const string Value329 = "MissionBikers2";
        public const string Value330 = "MissionBikers2to4";
        public const string Value331 = "MissionBikers2to8";
        public const string Value332 = "MissionBikers2to12";
        public const string Value333 = "MissionBikers2to16";
        public const string Value334 = "MissionCops1";
        public const string Value335 = "MissionCops1to2";
        public const string Value336 = "MissionCops2";
        public const string Value337 = "MissionCops2to4";
        public const string Value338 = "MissionCops2to8";
        public const string Value339 = "MissionCops2to12";
        public const string Value340 = "MissionCops2to16";
        public const string Value341 = "MissionVagos1";
        public const string Value342 = "MissionVagos1to2";
        public const string Value343 = "MissionVagos2";
        public const string Value344 = "MissionVagos2to4";
        public const string Value345 = "MissionVagos2to8";
        public const string Value346 = "MissionVagos2to12";
        public const string Value347 = "MissionVagos2to16";
        public const string Value348 = "GangBike";
        public const string Value349 = "GasGrenade";
        public const string Value350 = "PropertyForSale";
        public const string Value351 = "GangAttackPackage";
        public const string Value352 = "MartinMadrazzo";
        public const string Value353 = "EnemyHeliSpin";
        public const string Value354 = "Boost";
        public const string Value355 = "Devin";
        public const string Value356 = "Dock";
        public const string Value357 = "Garage";
        public const string Value358 = "GolfFlag";
        public const string Value359 = "Hangar";
        public const string Value36 = "CableCar";
        public const string Value360 = "Helipad";
        public const string Value361 = "JerryCan";
        public const string Value362 = "Mask";
        public const string Value363 = "HeistPrep";
        public const string Value364 = "Incapacitated";
        public const string Value365 = "SpawnPointPickup";
        public const string Value366 = "Boilersuit";
        public const string Value367 = "Completed";
        public const string Value368 = "Rockets";
        public const string Value369 = "GarageForSale";
        public const string Value37 = "Activities";
        public const string Value370 = "HelipadForSale";
        public const string Value371 = "DockForSale";
        public const string Value372 = "HangarForSale";
        public const string Value373 = "Placeholder6";
        public const string Value374 = "Business";
        public const string Value375 = "BusinessForSale";
        public const string Value376 = "RaceBike";
        public const string Value377 = "Parachute";
        public const string Value378 = "TeamDeathmatch";
        public const string Value379 = "RaceFoot";
        public const string Value38 = "Raceflag";
        public const string Value380 = "VehicleDeathmatch";
        public const string Value381 = "Barry";
        public const string Value382 = "Dom";
        public const string Value383 = "Maryann";
        public const string Value384 = "Cletus";
        public const string Value385 = "Josh";
        public const string Value386 = "Minute";
        public const string Value387 = "Omega";
        public const string Value388 = "Tonya";
        public const string Value389 = "Paparazzo";
        public const string Value390 = "Aim";
        public const string Value391 = "CrateDropBackground";
        public const string Value392 = "GreenAndNetPlayer1";
        public const string Value393 = "GreenAndNetPlayer2";
        public const string Value394 = "GreenAndNetPlayer3";
        public const string Value395 = "GreenAndFriendly";
        public const string Value396 = "NetPlayer1AndNetPlayer2";
        public const string Value397 = "NetPlayer1AndNetPlayer3";
        public const string Value398 = "Creator";
        public const string Value399 = "CreatorDirection";
        public const string Value4 = "Area";
        public const string Value40 = "Safehouse";
        public const string Value400 = "Abigail";
        public const string Value401 = "Blimp";
        public const string Value402 = "Repair";
        public const string Value403 = "Testosterone";
        public const string Value404 = "Dinghy";
        public const string Value405 = "Fanatic";
        public const string Value407 = "InfoIcon";
        public const string Value408 = "CaptureTheFlag";
        public const string Value409 = "LastTeamStanding";
        public const string Value41 = "Police";
        public const string Value410 = "Boat";
        public const string Value411 = "CaptureTheFlagBase";
        public const string Value413 = "CaptureTheFlagOutline";
        public const string Value414 = "CaptureTheFlagBaseNoBag";
        public const string Value415 = "WeaponJerrycan";
        public const string Value416 = "Rp";
        public const string Value417 = "LevelInside";
        public const string Value418 = "BountyHitInside";
        public const string Value419 = "CaptureTheUSAFlag";
        public const string Value42 = "PoliceChase";
        public const string Value420 = "CaptureTheUSAFlagOutline";
        public const string Value421 = "Tank";
        public const string Value422 = "PlayerHeli";
        public const string Value423 = "PlayerPlane";
        public const string Value424 = "PlayerJet";
        public const string Value425 = "CentreStroke";
        public const string Value426 = "PlayerGunCar";
        public const string Value427 = "PlayerBoat";
        public const string Value428 = "MPHeist";
        public const string Value429 = "Temp1";
        public const string Value43 = "PoliceHeli";
        public const string Value430 = "Temp2";
        public const string Value431 = "Temp3";
        public const string Value432 = "Temp4";
        public const string Value433 = "Temp5";
        public const string Value434 = "Temp6";
        public const string Value435 = "RaceStunt";
        public const string Value436 = "HotProperty";
        public const string Value437 = "UrbanWarfareVersus";
        public const string Value438 = "KingOfTheCastle";
        public const string Value439 = "PlayerKing";
        public const string Value44 = "BombA";
        public const string Value440 = "DeadDrop";
        public const string Value441 = "PennedIn";
        public const string Value442 = "Beast";
        public const string Value443 = "EdgePointer";
        public const string Value444 = "EdgeCrossTheLine";
        public const string Value445 = "MPLamar";
        public const string Value446 = "Bennys";
        public const string Value447 = "CornerNumber1";
        public const string Value448 = "CornerNumber2";
        public const string Value449 = "CornerNumber3";
        public const string Value450 = "CornerNumber4";
        public const string Value451 = "CornerNumber5";
        public const string Value452 = "CornerNumber6";
        public const string Value453 = "CornerNumber7";
        public const string Value454 = "CornerNumber8";
        public const string Value455 = "Yacht";
        public const string Value456 = "FindersKeepers";
        public const string Value457 = "AssaultPackage";
        public const string Value458 = "HuntTheBoss";
        public const string Value459 = "Sightseer";
        public const string Value460 = "TurretedLimo";
        public const string Value461 = "BellyOfTheBeast";
        public const string Value462 = "YachtLocation";
        public const string Value463 = "PickupBeast";
        public const string Value464 = "PickupZoned";
        public const string Value465 = "PickupRandom";
        public const string Value466 = "PickupSlowTime";
        public const string Value467 = "PickupSwap";
        public const string Value468 = "PickupThermal";
        public const string Value469 = "PickupWeed";
        public const string Value47 = "Snitch";
        public const string Value470 = "WeaponRailgun";
        public const string Value471 = "Seashark";
        public const string Value472 = "PickupHidden";
        public const string Value473 = "Warehouse";
        public const string Value474 = "WarehouseForSale";
        public const string Value475 = "Office";
        public const string Value476 = "OfficeForSale";
        public const string Value477 = "Truck";
        public const string Value478 = "Contraband";
        public const string Value479 = "Trailer";
        public const string Value48 = "PlanningLocations";
        public const string Value480 = "VIP";
        public const string Value481 = "Cargobob";
        public const string Value482 = "AreaOutline";
        public const string Value483 = "PickupAccelerator";
        public const string Value484 = "PickupGhost";
        public const string Value485 = "PickupDetonator";
        public const string Value486 = "PickupBomb";
        public const string Value487 = "PickupArmoured";
        public const string Value488 = "Stunt";
        public const string Value489 = "WeaponLives";
        public const string Value490 = "StuntPremium";
        public const string Value491 = "Adversary";
        public const string Value492 = "BikerClubhouse";
        public const string Value493 = "BikerCagedIn";
        public const string Value494 = "BikerTurfWar";
        public const string Value495 = "BikerJoust";
        public const string Value496 = "ProductionWeed";
        public const string Value497 = "ProductionCrack";
        public const string Value498 = "ProductionFakeId";
        public const string Value499 = "ProductionMeth";
        public const string Value5 = "Centre";
        public const string Value50 = "CriminalCarsteal";
        public const string Value500 = "ProductionMoney";
        public const string Value501 = "Package";
        public const string Value502 = "Capture1";
        public const string Value503 = "Capture2";
        public const string Value504 = "Capture3";
        public const string Value505 = "Capture4";
        public const string Value506 = "Capture5";
        public const string Value507 = "Capture6";
        public const string Value508 = "Capture7";
        public const string Value509 = "Capture8";
        public const string Value51 = "CriminalDrugs";
        public const string Value510 = "Capture9";
        public const string Value511 = "Capture10";
        public const string Value512 = "Quad";
        public const string Value513 = "Bus";
        public const string Value514 = "DrugsPackage";
        public const string Value515 = "PickupJump";
        public const string Value516 = "Adversary4";
        public const string Value517 = "Adversary8";
        public const string Value518 = "Adversary10";
        public const string Value519 = "Adversary12";
        public const string Value52 = "CriminalHoldups";
        public const string Value520 = "Adversary16";
        public const string Value521 = "Laptop";
        public const string Value522 = "PickupDeadline";
        public const string Value523 = "SportsCar";
        public const string Value524 = "WarehouseVehicle";
        public const string Value525 = "RegPapers";
        public const string Value526 = "PoliceStationDropoff";
        public const string Value527 = "Junkyard";
        public const string Value528 = "ExVech1";
        public const string Value529 = "ExVech2";
        public const string Value530 = "ExVech3";
        public const string Value531 = "ExVech4";
        public const string Value532 = "ExVech5";
        public const string Value533 = "ExVech6";
        public const string Value534 = "ExVech7";
        public const string Value535 = "TargetA";
        public const string Value536 = "TargetB";
        public const string Value537 = "TargetC";
        public const string Value538 = "TargetD";
        public const string Value539 = "TargetE";
        public const string Value54 = "CriminalPlayer";
        public const string Value540 = "TargetF";
        public const string Value541 = "TargetG";
        public const string Value542 = "TargetH";
        public const string Value543 = "Juggernaut";
        public const string Value544 = "PickupRepair";
        public const string Value545 = "SteeringWheel";
        public const string Value546 = "Trophy";
        public const string Value547 = "PickupRocketBoost";
        public const string Value548 = "PickupHomingRocket";
        public const string Value549 = "PickupMachinegun";
        public const string Value550 = "PickupParachute";
        public const string Value551 = "PickupTime5";
        public const string Value552 = "PickupTime10";
        public const string Value553 = "PickupTime15";
        public const string Value554 = "PickupTime20";
        public const string Value555 = "PickupTime30";
        public const string Value556 = "Supplies";
        public const string Value557 = "PropertyBunker";
        public const string Value558 = "GrWvm1";
        public const string Value559 = "GrWvm2";
        public const string Value56 = "CopPatrol";
        public const string Value560 = "GrWvm3";
        public const string Value561 = "GrWvm4";
        public const string Value562 = "GrWvm5";
        public const string Value563 = "GrWvm6";
        public const string Value564 = "GrCovertOps";
        public const string Value565 = "AdversaryBunker";
        public const string Value566 = "GrMocUpgrade";
        public const string Value567 = "GrWUpgrade";
        public const string Value568 = "SmCargo";
        public const string Value569 = "SmHangar";
        public const string Value57 = "CopPlayer";
        public const string Value570 = "TfCheckpoint";
        public const string Value571 = "RaceTf";
        public const string Value572 = "SmWp1";
        public const string Value573 = "SmWp2";
        public const string Value574 = "SmWp3";
        public const string Value575 = "SmWp4";
        public const string Value576 = "SmWp5";
        public const string Value577 = "SmWp6";
        public const string Value578 = "SmWp7";
        public const string Value579 = "SmWp8";
        public const string Value58 = "CriminalWanted";
        public const string Value580 = "SmWp9";
        public const string Value581 = "SmWp10";
        public const string Value582 = "SmWp11";
        public const string Value583 = "SmWp12";
        public const string Value584 = "SmWp13";
        public const string Value585 = "SmWp14";
        public const string Value586 = "NhpBag";
        public const string Value587 = "NhpChest";
        public const string Value588 = "NhpOrbit";
        public const string Value589 = "NhpVeh1";
        public const string Value59 = "Heist";
        public const string Value590 = "NhpBase";
        public const string Value591 = "NhpOverlay";
        public const string Value592 = "NhpTurret";
        public const string Value593 = "NhpMgFirewall";
        public const string Value594 = "NhpMgNode";
        public const string Value595 = "NhpWp1";
        public const string Value596 = "NhpWp2";
        public const string Value597 = "NhpWp3";
        public const string Value598 = "NhpWp4";
        public const string Value599 = "NhpWp5";
        public const string Value6 = "North";
        public const string Value60 = "PoliceStation";
        public const string Value600 = "NhpWp6";
        public const string Value601 = "NhpWp7";
        public const string Value602 = "NhpWp8";
        public const string Value603 = "NhpWp9";
        public const string Value604 = "NhpCCTV";
        public const string Value605 = "NhpStarterpack";
        public const string Value606 = "NhpTurretConsole";
        public const string Value607 = "NhpMgMirRotate";
        public const string Value608 = "NhpMgMirStatic";
        public const string Value609 = "NhpMgProxy";
        public const string Value61 = "Hospital";
        public const string Value610 = "AcsrRaceTarget";
        public const string Value611 = "AcsrRaceHotring";
        public const string Value612 = "AcsrWp1";
        public const string Value613 = "AcsrWp2";
        public const string Value614 = "BatClubProperty";
        public const string Value615 = "BatCargo";
        public const string Value616 = "BatTruck";
        public const string Value617 = "BatHackJewel";
        public const string Value618 = "BatHackGold";
        public const string Value619 = "BatKeypad";
        public const string Value62 = "AssassinsMark";
        public const string Value620 = "BatHackTarget";
        public const string Value621 = "PickupDtbHealth";
        public const string Value622 = "PickupDtbBlastIncrease";
        public const string Value623 = "PickupDtbBlastDecrease";
        public const string Value624 = "PickupDtbBombIncrease";
        public const string Value625 = "PickupDtbBombDecrease";
        public const string Value626 = "BatRivalClub";
        public const string Value627 = "BatDrone";
        public const string Value628 = "BatCashReg";
        public const string Value629 = "CCTV";
        public const string Value63 = "Elevator";
        public const string Value630 = "BatAssassinate";
        public const string Value631 = "BatPbus";
        public const string Value632 = "BatWp1";
        public const string Value633 = "BatWp2";
        public const string Value634 = "BatWp3";
        public const string Value635 = "BatWp4";
        public const string Value636 = "BatWp5";
        public const string Value637 = "BatWp6";
        public const string Value638 = "Blimp2";
        public const string Value639 = "Oppressor2";
        public const string Value64 = "Helicopter";
        public const string Value640 = "BatWp7";
        public const string Value641 = "ArenaSeries";
        public const string Value642 = "ArenaPremium";
        public const string Value643 = "ArenaWorkshop";
        public const string Value644 = "RaceWars";
        public const string Value645 = "ArenaTurret";
        public const string Value646 = "ArenaRCCar";
        public const string Value647 = "ArenaRCWorkshop";
        public const string Value648 = "ArenaTrapFire";
        public const string Value649 = "ArenaTrapFlip";
        public const string Value650 = "ArenaTrapSea";
        public const string Value651 = "ArenaTrapTurn";
        public const string Value652 = "ArenaTrapPit";
        public const string Value653 = "ArenaTrapMine";
        public const string Value654 = "ArenaTrapBomb";
        public const string Value655 = "ArenaTrapWall";
        public const string Value656 = "ArenaTrapBrd";
        public const string Value657 = "ArenaTrapSbrd";
        public const string Value658 = "ArenaBruiser";
        public const string Value659 = "ArenaBrutus";
        public const string Value66 = "RandomCharacter";
        public const string Value660 = "ArenaCerberus";
        public const string Value661 = "ArenaDeathbike";
        public const string Value662 = "ArenaDominator";
        public const string Value663 = "ArenaImpaler";
        public const string Value664 = "ArenaImperator";
        public const string Value665 = "ArenaIssi";
        public const string Value666 = "ArenaSasquatch";
        public const string Value667 = "ArenaScarab";
        public const string Value668 = "ArenaSlamvan";
        public const string Value669 = "ArenaZr";
        public const string Value67 = "SecurityVan";
        public const string Value670 = "AP";
        public const string Value671 = "ComicStore";
        public const string Value672 = "CopCar";
        public const string Value673 = "RCTimeTrials";
        public const string Value674 = "KingOfTheHill";
        public const string Value675 = "KingOfTheHillTeams";
        public const string Value676 = "Rucksack";
        public const string Value677 = "ShippingContainer";
        public const string Value678 = "Agatha";
        public const string Value679 = "Casino";
        public const string Value68 = "TowTruck";
        public const string Value680 = "CasinoTableGames";
        public const string Value681 = "CasinoWheel";
        public const string Value682 = "CasinoConcierge";
        public const string Value683 = "CasinoChips";
        public const string Value684 = "CasinoHorseRacing";
        public const string Value685 = "AdversaryFeatured";
        public const string Value686 = "Roulette1";
        public const string Value687 = "Roulette2";
        public const string Value688 = "Roulette3";
        public const string Value689 = "Roulette4";
        public const string Value690 = "Roulette5";
        public const string Value691 = "Roulette6";
        public const string Value692 = "Roulette7";
        public const string Value693 = "Roulette8";
        public const string Value694 = "Roulette9";
        public const string Value695 = "Roulette10";
        public const string Value696 = "Roulette11";
        public const string Value697 = "Roulette12";
        public const string Value698 = "Roulette13";
        public const string Value699 = "Roulette14";
        public const string Value7 = "Waypoint";
        public const string Value70 = "IllegalParking";
        public const string Value700 = "Roulette15";
        public const string Value701 = "Roulette16";
        public const string Value702 = "Roulette17";
        public const string Value703 = "Roulette18";
        public const string Value704 = "Roulette19";
        public const string Value705 = "Roulette20";
        public const string Value706 = "Roulette21";
        public const string Value707 = "Roulette22";
        public const string Value708 = "Roulette23";
        public const string Value709 = "Roulette24";
        public const string Value71 = "Barber";
        public const string Value710 = "Roulette25";
        public const string Value711 = "Roulette26";
        public const string Value712 = "Roulette27";
        public const string Value713 = "Roulette28";
        public const string Value714 = "Roulette29";
        public const string Value715 = "Roulette30";
        public const string Value716 = "Roulette31";
        public const string Value717 = "Roulette32";
        public const string Value718 = "Roulette33";
        public const string Value719 = "Roulette34";
        public const string Value72 = "CarModShop";
        public const string Value720 = "Roulette35";
        public const string Value721 = "Roulette36";
        public const string Value722 = "Roulette0";
        public const string Value723 = "Roulette00";
        public const string Value724 = "Limo";
        public const string Value725 = "WeaponAlien";
        public const string Value726 = "RaceOpenWheel";
        public const string Value727 = "Rappel";
        public const string Value728 = "SwapCar";
        public const string Value729 = "ScubaGear";
        public const string Value73 = "ClothesStore";
        public const string Value730 = "Cpanel1";
        public const string Value731 = "Cpanel2";
        public const string Value732 = "Cpanel3";
        public const string Value733 = "Cpanel4";
        public const string Value734 = "SnowTruck";
        public const string Value735 = "Buggy1";
        public const string Value736 = "Buggy2";
        public const string Value737 = "Zhaba";
        public const string Value738 = "Gerald";
        public const string Value739 = "Ron";
        public const string Value740 = "Arcade";
        public const string Value741 = "DroneControls";
        public const string Value742 = "RCTank";
        public const string Value743 = "Stairs";
        public const string Value744 = "Camera2";
        public const string Value745 = "Winky";
        public const string Value746 = "MiniSub";
        public const string Value747 = "KartRetro";
        public const string Value748 = "KartModern";
        public const string Value749 = "MilitaryQuad";
        public const string Value75 = "Tattoo";
        public const string Value750 = "MilitaryTruck";
        public const string Value751 = "ShipWheel";
        public const string Value752 = "UFO";
        public const string Value753 = "Seasparrow2";
        public const string Value754 = "Dinghy2";
        public const string Value755 = "PatrolBoat";
        public const string Value756 = "RetroSportsCar";
        public const string Value757 = "Squadee";
        public const string Value758 = "FoldingWingJet";
        public const string Value759 = "Valkyrie2";
        public const string Value76 = "ArmenianFamily";
        public const string Value760 = "Sub2";
        public const string Value761 = "BoltCutters";
        public const string Value762 = "RappelGear";
        public const string Value763 = "KeyCard";
        public const string Value764 = "Password";
        public const string Value765 = "IslandHeistPrep";
        public const string Value766 = "IslandParty";
        public const string Value767 = "ControlTower";
        public const string Value768 = "UnderwaterGate";
        public const string Value769 = "PowerSwitch";
        public const string Value77 = "LesterFamily";
        public const string Value770 = "CompoundGate";
        public const string Value771 = "RappelPoint";
        public const string Value772 = "KeyPad";
        public const string Value773 = "SubControls";
        public const string Value774 = "SubPeriscope";
        public const string Value775 = "SubMissile";
        public const string Value776 = "Painting";
        public const string Value777 = "CarMeet";
        public const string Value778 = "CarTestArea";
        public const string Value779 = "AutoShopProperty";
        public const string Value78 = "MichaelFamily";
        public const string Value780 = "DocksExport";
        public const string Value781 = "PrizeCar";
        public const string Value782 = "TestCar";
        public const string Value783 = "CarRobberyBoard";
        public const string Value784 = "CarRobberyPrep";
        public const string Value785 = "StreetRaceSeries";
        public const string Value786 = "PursuitSeries";
        public const string Value787 = "CarMeetOrganiser";
        public const string Value788 = "SecuroServ";
        public const string Value789 = "BountyCollectibles";
        public const string Value79 = "TrevorFamily";
        public const string Value790 = "MovieCollectibles";
        public const string Value791 = "TrailerRamp";
        public const string Value792 = "RaceOrganiser";
        public const string Value793 = "ChalkboardList";
        public const string Value794 = "ExportVehicle";
        public const string Value795 = "Train";
        public const string Value796 = "HeistDiamond";
        public const string Value797 = "HeistDoomsday";
        public const string Value798 = "HeistIsland";
        public const string Value799 = "Slamvan2";
        public const string Value8 = "Radius";
        public const string Value80 = "JewelryHeist";
        public const string Value800 = "Crusader";
        public const string Value801 = "ConstructionOutfit";
        public const string Value802 = "OverlayJammed";
        public const string Value803 = "HeistIslandUnavailable";
        public const string Value804 = "HeistDiamondUnavailable";
        public const string Value805 = "HeistDoomsdayUnavailable";
        public const string Value806 = "Placeholder7";
        public const string Value807 = "Placeholder8";
        public const string Value808 = "Placeholder9";
        public const string Value809 = "FeaturedSeries";
        public const string Value810 = "VehicleForSale";
        public const string Value811 = "VanKeys";
        public const string Value812 = "SuvService";
        public const string Value813 = "SecurityContract";
        public const string Value814 = "Safe";
        public const string Value815 = "PedR";
        public const string Value816 = "PedE";
        public const string Value817 = "Payphone";
        public const string Value818 = "Patriot3";
        public const string Value819 = "MusicStudio";
        public const string Value82 = "DragRaceFinish";
        public const string Value820 = "Jubilee";
        public const string Value821 = "Granger2";
        public const string Value822 = "ExplosiveCharge";
        public const string Value823 = "Deity";
        public const string Value824 = "DChampion";
        public const string Value825 = "Buffalo4";
        public const string Value826 = "Agency";
        public const string Value84 = "Rampage";
        public const string Value85 = "VinewoodTours";
        public const string Value86 = "LamarFamily";
        public const string Value88 = "FranklinFamily";
        public const string Value89 = "ChineseStrand";
        public const string Value9 = "RadiusOutline";
        public const string Value90 = "FlightSchool";
        public const string Value91 = "EyeSky";
        public const string Value92 = "AirHockey";
        public const string Value93 = "Bar";
        public const string Value94 = "BaseJump";
        public const string Value95 = "Basketball";
        public const string Value96 = "BiolabHeist";
        public const string Value99 = "CabaretClub";
        [Name("Abigail")] public static extern double Abigail { get; }
        [Name("AcsrRaceHotring")] public static extern double AcsrRaceHotring { get; }
        [Name("AcsrRaceTarget")] public static extern double AcsrRaceTarget { get; }
        [Name("AcsrWp1")] public static extern double AcsrWp1 { get; }
        [Name("AcsrWp2")] public static extern double AcsrWp2 { get; }
        [Name("Activities")] public static extern double Activities { get; }
        [Name("Adversary")] public static extern double Adversary { get; }
        [Name("Adversary10")] public static extern double Adversary10 { get; }
        [Name("Adversary12")] public static extern double Adversary12 { get; }
        [Name("Adversary16")] public static extern double Adversary16 { get; }
        [Name("Adversary4")] public static extern double Adversary4 { get; }
        [Name("Adversary8")] public static extern double Adversary8 { get; }
        [Name("AdversaryBunker")] public static extern double AdversaryBunker { get; }
        [Name("AdversaryFeatured")] public static extern double AdversaryFeatured { get; }
        [Name("Agatha")] public static extern double Agatha { get; }
        [Name("Agency")] public static extern double Agency { get; }
        [Name("AI")] public static extern double AI { get; }
        [Name("Aim")] public static extern double Aim { get; }
        [Name("AirHockey")] public static extern double AirHockey { get; }
        [Name("Airport")] public static extern double Airport { get; }
        [Name("Altruist")] public static extern double Altruist { get; }
        [Name("AP")] public static extern double AP { get; }
        [Name("Arcade")] public static extern double Arcade { get; }
        [Name("Area")] public static extern double Area { get; }
        [Name("AreaOutline")] public static extern double AreaOutline { get; }
        [Name("ArenaBruiser")] public static extern double ArenaBruiser { get; }
        [Name("ArenaBrutus")] public static extern double ArenaBrutus { get; }
        [Name("ArenaCerberus")] public static extern double ArenaCerberus { get; }
        [Name("ArenaDeathbike")] public static extern double ArenaDeathbike { get; }
        [Name("ArenaDominator")] public static extern double ArenaDominator { get; }
        [Name("ArenaImpaler")] public static extern double ArenaImpaler { get; }
        [Name("ArenaImperator")] public static extern double ArenaImperator { get; }
        [Name("ArenaIssi")] public static extern double ArenaIssi { get; }
        [Name("ArenaPremium")] public static extern double ArenaPremium { get; }
        [Name("ArenaRCCar")] public static extern double ArenaRCCar { get; }
        [Name("ArenaRCWorkshop")] public static extern double ArenaRCWorkshop { get; }
        [Name("ArenaSasquatch")] public static extern double ArenaSasquatch { get; }
        [Name("ArenaScarab")] public static extern double ArenaScarab { get; }
        [Name("ArenaSeries")] public static extern double ArenaSeries { get; }
        [Name("ArenaSlamvan")] public static extern double ArenaSlamvan { get; }
        [Name("ArenaTrapBomb")] public static extern double ArenaTrapBomb { get; }
        [Name("ArenaTrapBrd")] public static extern double ArenaTrapBrd { get; }
        [Name("ArenaTrapFire")] public static extern double ArenaTrapFire { get; }
        [Name("ArenaTrapFlip")] public static extern double ArenaTrapFlip { get; }
        [Name("ArenaTrapMine")] public static extern double ArenaTrapMine { get; }
        [Name("ArenaTrapPit")] public static extern double ArenaTrapPit { get; }
        [Name("ArenaTrapSbrd")] public static extern double ArenaTrapSbrd { get; }
        [Name("ArenaTrapSea")] public static extern double ArenaTrapSea { get; }
        [Name("ArenaTrapTurn")] public static extern double ArenaTrapTurn { get; }
        [Name("ArenaTrapWall")] public static extern double ArenaTrapWall { get; }
        [Name("ArenaTurret")] public static extern double ArenaTurret { get; }
        [Name("ArenaWorkshop")] public static extern double ArenaWorkshop { get; }
        [Name("ArenaZr")] public static extern double ArenaZr { get; }
        [Name("ArmenianFamily")] public static extern double ArmenianFamily { get; }
        [Name("ArmsDealing")] public static extern double ArmsDealing { get; }
        [Name("ArmsDealingAir")] public static extern double ArmsDealingAir { get; }
        [Name("ArmWrestling")] public static extern double ArmWrestling { get; }
        [Name("AssassinsMark")] public static extern double AssassinsMark { get; }
        [Name("AssaultPackage")] public static extern double AssaultPackage { get; }
        [Name("AutoShopProperty")] public static extern double AutoShopProperty { get; }
        [Name("BandStrand")] public static extern double BandStrand { get; }
        [Name("Bar")] public static extern double Bar { get; }
        [Name("Barber")] public static extern double Barber { get; }
        [Name("Barry")] public static extern double Barry { get; }
        [Name("BaseJump")] public static extern double BaseJump { get; }
        [Name("Basketball")] public static extern double Basketball { get; }
        [Name("BatAssassinate")] public static extern double BatAssassinate { get; }
        [Name("BatCargo")] public static extern double BatCargo { get; }
        [Name("BatCashReg")] public static extern double BatCashReg { get; }
        [Name("BatClubProperty")] public static extern double BatClubProperty { get; }
        [Name("BatDrone")] public static extern double BatDrone { get; }
        [Name("BatHackGold")] public static extern double BatHackGold { get; }
        [Name("BatHackJewel")] public static extern double BatHackJewel { get; }
        [Name("BatHackTarget")] public static extern double BatHackTarget { get; }
        [Name("BatKeypad")] public static extern double BatKeypad { get; }
        [Name("BatPbus")] public static extern double BatPbus { get; }
        [Name("BatRivalClub")] public static extern double BatRivalClub { get; }
        [Name("BatTruck")] public static extern double BatTruck { get; }
        [Name("BatWp1")] public static extern double BatWp1 { get; }
        [Name("BatWp2")] public static extern double BatWp2 { get; }
        [Name("BatWp3")] public static extern double BatWp3 { get; }
        [Name("BatWp4")] public static extern double BatWp4 { get; }
        [Name("BatWp5")] public static extern double BatWp5 { get; }
        [Name("BatWp6")] public static extern double BatWp6 { get; }
        [Name("BatWp7")] public static extern double BatWp7 { get; }
        [Name("Beast")] public static extern double Beast { get; }
        [Name("BellyOfTheBeast")] public static extern double BellyOfTheBeast { get; }
        [Name("Bennys")] public static extern double Bennys { get; }
        [Name("BikerCagedIn")] public static extern double BikerCagedIn { get; }
        [Name("BikerClubhouse")] public static extern double BikerClubhouse { get; }
        [Name("BikerJoust")] public static extern double BikerJoust { get; }
        [Name("BikerTurfWar")] public static extern double BikerTurfWar { get; }
        [Name("BiolabHeist")] public static extern double BiolabHeist { get; }
        [Name("Blimp")] public static extern double Blimp { get; }
        [Name("Blimp2")] public static extern double Blimp2 { get; }
        [Name("Boat")] public static extern double Boat { get; }
        [Name("Boilersuit")] public static extern double Boilersuit { get; }
        [Name("BoltCutters")] public static extern double BoltCutters { get; }
        [Name("BombA")] public static extern double BombA { get; }
        [Name("Boost")] public static extern double Boost { get; }
        [Name("BountyCollectibles")] public static extern double BountyCollectibles { get; }
        [Name("BountyHit")] public static extern double BountyHit { get; }
        [Name("BountyHitInside")] public static extern double BountyHitInside { get; }
        [Name("Buffalo4")] public static extern double Buffalo4 { get; }
        [Name("Buggy1")] public static extern double Buggy1 { get; }
        [Name("Buggy2")] public static extern double Buggy2 { get; }
        [Name("Bugstar")] public static extern double Bugstar { get; }
        [Name("Bus")] public static extern double Bus { get; }
        [Name("Business")] public static extern double Business { get; }
        [Name("BusinessForSale")] public static extern double BusinessForSale { get; }
        [Name("CabaretClub")] public static extern double CabaretClub { get; }
        [Name("CableCar")] public static extern double CableCar { get; }
        [Name("Camera")] public static extern double Camera { get; }
        [Name("Camera2")] public static extern double Camera2 { get; }
        [Name("CameraBadger")] public static extern double CameraBadger { get; }
        [Name("CameraFacade")] public static extern double CameraFacade { get; }
        [Name("CameraIfruit")] public static extern double CameraIfruit { get; }
        [Name("Capture1")] public static extern double Capture1 { get; }
        [Name("Capture10")] public static extern double Capture10 { get; }
        [Name("Capture2")] public static extern double Capture2 { get; }
        [Name("Capture3")] public static extern double Capture3 { get; }
        [Name("Capture4")] public static extern double Capture4 { get; }
        [Name("Capture5")] public static extern double Capture5 { get; }
        [Name("Capture6")] public static extern double Capture6 { get; }
        [Name("Capture7")] public static extern double Capture7 { get; }
        [Name("Capture8")] public static extern double Capture8 { get; }
        [Name("Capture9")] public static extern double Capture9 { get; }
        [Name("CaptureTheFlag")] public static extern double CaptureTheFlag { get; }
        [Name("CaptureTheFlagBase")] public static extern double CaptureTheFlagBase { get; }
        [Name("CaptureTheFlagBaseNoBag")] public static extern double CaptureTheFlagBaseNoBag { get; }
        [Name("CaptureTheFlagOutline")] public static extern double CaptureTheFlagOutline { get; }
        [Name("CaptureTheUSAFlag")] public static extern double CaptureTheUSAFlag { get; }
        [Name("CaptureTheUSAFlagOutline")] public static extern double CaptureTheUSAFlagOutline { get; }
        [Name("Cargobob")] public static extern double Cargobob { get; }
        [Name("CarMeet")] public static extern double CarMeet { get; }
        [Name("CarMeetOrganiser")] public static extern double CarMeetOrganiser { get; }
        [Name("CarModShop")] public static extern double CarModShop { get; }
        [Name("CarRobberyBoard")] public static extern double CarRobberyBoard { get; }
        [Name("CarRobberyPrep")] public static extern double CarRobberyPrep { get; }
        [Name("CarTestArea")] public static extern double CarTestArea { get; }
        [Name("CarWash")] public static extern double CarWash { get; }
        [Name("CashCops")] public static extern double CashCops { get; }
        [Name("CashLost")] public static extern double CashLost { get; }
        [Name("CashPickup")] public static extern double CashPickup { get; }
        [Name("CashVagos")] public static extern double CashVagos { get; }
        [Name("Casino")] public static extern double Casino { get; }
        [Name("CasinoChips")] public static extern double CasinoChips { get; }
        [Name("CasinoConcierge")] public static extern double CasinoConcierge { get; }
        [Name("CasinoHorseRacing")] public static extern double CasinoHorseRacing { get; }
        [Name("CasinoTableGames")] public static extern double CasinoTableGames { get; }
        [Name("CasinoWheel")] public static extern double CasinoWheel { get; }
        [Name("CCTV")] public static extern double CCTV { get; }
        [Name("CelebrityTheft")] public static extern double CelebrityTheft { get; }
        [Name("Centre")] public static extern double Centre { get; }
        [Name("CentreRed")] public static extern double CentreRed { get; }
        [Name("CentreStroke")] public static extern double CentreStroke { get; }
        [Name("ChalkboardList")] public static extern double ChalkboardList { get; }
        [Name("ChineseStrand")] public static extern double ChineseStrand { get; }
        [Name("Chinook")] public static extern double Chinook { get; }
        [Name("Chop")] public static extern double Chop { get; }
        [Name("Cinema")] public static extern double Cinema { get; }
        [Name("Cletus")] public static extern double Cletus { get; }
        [Name("ClothesStore")] public static extern double ClothesStore { get; }
        [Name("ComedyClub")] public static extern double ComedyClub { get; }
        [Name("ComicStore")] public static extern double ComicStore { get; }
        [Name("Completed")] public static extern double Completed { get; }
        [Name("CompoundGate")] public static extern double CompoundGate { get; }
        [Name("ConstructionOutfit")] public static extern double ConstructionOutfit { get; }
        [Name("Contraband")] public static extern double Contraband { get; }
        [Name("ControlTower")] public static extern double ControlTower { get; }
        [Name("CopCar")] public static extern double CopCar { get; }
        [Name("CopPatrol")] public static extern double CopPatrol { get; }
        [Name("CopPlayer")] public static extern double CopPlayer { get; }
        [Name("CornerNumber1")] public static extern double CornerNumber1 { get; }
        [Name("CornerNumber2")] public static extern double CornerNumber2 { get; }
        [Name("CornerNumber3")] public static extern double CornerNumber3 { get; }
        [Name("CornerNumber4")] public static extern double CornerNumber4 { get; }
        [Name("CornerNumber5")] public static extern double CornerNumber5 { get; }
        [Name("CornerNumber6")] public static extern double CornerNumber6 { get; }
        [Name("CornerNumber7")] public static extern double CornerNumber7 { get; }
        [Name("CornerNumber8")] public static extern double CornerNumber8 { get; }
        [Name("Cpanel1")] public static extern double Cpanel1 { get; }
        [Name("Cpanel2")] public static extern double Cpanel2 { get; }
        [Name("Cpanel3")] public static extern double Cpanel3 { get; }
        [Name("Cpanel4")] public static extern double Cpanel4 { get; }
        [Name("CrateDrop")] public static extern double CrateDrop { get; }
        [Name("CrateDropBackground")] public static extern double CrateDropBackground { get; }
        [Name("Creator")] public static extern double Creator { get; }
        [Name("CreatorDirection")] public static extern double CreatorDirection { get; }
        [Name("CriminalCarsteal")] public static extern double CriminalCarsteal { get; }
        [Name("CriminalCarStealBikers")] public static extern double CriminalCarStealBikers { get; }
        [Name("CriminalCarStealCops")] public static extern double CriminalCarStealCops { get; }
        [Name("CriminalCarStealVagos")] public static extern double CriminalCarStealVagos { get; }
        [Name("CriminalCuffKeys")] public static extern double CriminalCuffKeys { get; }
        [Name("CriminalDrugs")] public static extern double CriminalDrugs { get; }
        [Name("CriminalHoldups")] public static extern double CriminalHoldups { get; }
        [Name("CriminalPlayer")] public static extern double CriminalPlayer { get; }
        [Name("CriminalSavedVehicle")] public static extern double CriminalSavedVehicle { get; }
        [Name("CriminalWanted")] public static extern double CriminalWanted { get; }
        [Name("Crusader")] public static extern double Crusader { get; }
        [Name("CustodyBikers")] public static extern double CustodyBikers { get; }
        [Name("CustodyDropOff")] public static extern double CustodyDropOff { get; }
        [Name("CustodyVagos")] public static extern double CustodyVagos { get; }
        [Name("Darts")] public static extern double Darts { get; }
        [Name("DChampion")] public static extern double DChampion { get; }
        [Name("Dead")] public static extern double Dead { get; }
        [Name("DeadDrop")] public static extern double DeadDrop { get; }
        [Name("Deathmatch")] public static extern double Deathmatch { get; }
        [Name("Deity")] public static extern double Deity { get; }
        [Name("Devin")] public static extern double Devin { get; }
        [Name("Dinghy")] public static extern double Dinghy { get; }
        [Name("Dinghy2")] public static extern double Dinghy2 { get; }
        [Name("Dock")] public static extern double Dock { get; }
        [Name("DockForSale")] public static extern double DockForSale { get; }
        [Name("DocksExport")] public static extern double DocksExport { get; }
        [Name("DocksHeist")] public static extern double DocksHeist { get; }
        [Name("Dom")] public static extern double Dom { get; }
        [Name("DragRaceFinish")] public static extern double DragRaceFinish { get; }
        [Name("Drill")] public static extern double Drill { get; }
        [Name("DrivingBikers")] public static extern double DrivingBikers { get; }
        [Name("DrivingCops")] public static extern double DrivingCops { get; }
        [Name("DrivingVagos")] public static extern double DrivingVagos { get; }
        [Name("DroneControls")] public static extern double DroneControls { get; }
        [Name("DrugsPackage")] public static extern double DrugsPackage { get; }
        [Name("EdgeCrossTheLine")] public static extern double EdgeCrossTheLine { get; }
        [Name("EdgePointer")] public static extern double EdgePointer { get; }
        [Name("Elevator")] public static extern double Elevator { get; }
        [Name("EnemyHeliSpin")] public static extern double EnemyHeliSpin { get; }
        [Name("Epsilon")] public static extern double Epsilon { get; }
        [Name("ExplosiveCharge")] public static extern double ExplosiveCharge { get; }
        [Name("ExportVehicle")] public static extern double ExportVehicle { get; }
        [Name("ExVech1")] public static extern double ExVech1 { get; }
        [Name("ExVech2")] public static extern double ExVech2 { get; }
        [Name("ExVech3")] public static extern double ExVech3 { get; }
        [Name("ExVech4")] public static extern double ExVech4 { get; }
        [Name("ExVech5")] public static extern double ExVech5 { get; }
        [Name("ExVech6")] public static extern double ExVech6 { get; }
        [Name("ExVech7")] public static extern double ExVech7 { get; }
        [Name("EyeSky")] public static extern double EyeSky { get; }
        [Name("Fairground")] public static extern double Fairground { get; }
        [Name("Fanatic")] public static extern double Fanatic { get; }
        [Name("FbiHeist")] public static extern double FbiHeist { get; }
        [Name("FbiOfficersStrand")] public static extern double FbiOfficersStrand { get; }
        [Name("FeaturedSeries")] public static extern double FeaturedSeries { get; }
        [Name("FinaleBankHeist")] public static extern double FinaleBankHeist { get; }
        [Name("FinancierStrand")] public static extern double FinancierStrand { get; }
        [Name("FinancierStrandGrey")] public static extern double FinancierStrandGrey { get; }
        [Name("FindersKeepers")] public static extern double FindersKeepers { get; }
        [Name("Firetruck")] public static extern double Firetruck { get; }
        [Name("FlightSchool")] public static extern double FlightSchool { get; }
        [Name("FoldingWingJet")] public static extern double FoldingWingJet { get; }
        [Name("FranklinA")] public static extern double FranklinA { get; }
        [Name("FranklinB")] public static extern double FranklinB { get; }
        [Name("FranklinC")] public static extern double FranklinC { get; }
        [Name("FranklinFamily")] public static extern double FranklinFamily { get; }
        [Name("FranklinFamilyBlue")] public static extern double FranklinFamilyBlue { get; }
        [Name("FranklinFamilyGrey")] public static extern double FranklinFamilyGrey { get; }
        [Name("Friend")] public static extern double Friend { get; }
        [Name("FriendCinema")] public static extern double FriendCinema { get; }
        [Name("FriendComedyClub")] public static extern double FriendComedyClub { get; }
        [Name("FriendDarts")] public static extern double FriendDarts { get; }
        [Name("FriendGolf")] public static extern double FriendGolf { get; }
        [Name("FriendLiveMusic")] public static extern double FriendLiveMusic { get; }
        [Name("FriendStripClub")] public static extern double FriendStripClub { get; }
        [Name("FriendTennis")] public static extern double FriendTennis { get; }
        [Name("GangAttackPackage")] public static extern double GangAttackPackage { get; }
        [Name("GangBike")] public static extern double GangBike { get; }
        [Name("GangBikers")] public static extern double GangBikers { get; }
        [Name("GangBikersHighlight")] public static extern double GangBikersHighlight { get; }
        [Name("GangCops")] public static extern double GangCops { get; }
        [Name("GangCopsHighlight")] public static extern double GangCopsHighlight { get; }
        [Name("GangCopsPartner")] public static extern double GangCopsPartner { get; }
        [Name("GangHighlight")] public static extern double GangHighlight { get; }
        [Name("GangMexicans")] public static extern double GangMexicans { get; }
        [Name("GangMexicansHighlight")] public static extern double GangMexicansHighlight { get; }
        [Name("GangVehicle")] public static extern double GangVehicle { get; }
        [Name("GangVehicleBikers")] public static extern double GangVehicleBikers { get; }
        [Name("GangVehicleCops")] public static extern double GangVehicleCops { get; }
        [Name("GangVehicleVagos")] public static extern double GangVehicleVagos { get; }
        [Name("Garage")] public static extern double Garage { get; }
        [Name("GarageForSale")] public static extern double GarageForSale { get; }
        [Name("Garbage")] public static extern double Garbage { get; }
        [Name("GasGrenade")] public static extern double GasGrenade { get; }
        [Name("Gerald")] public static extern double Gerald { get; }
        [Name("GetawayCar")] public static extern double GetawayCar { get; }
        [Name("Golf")] public static extern double Golf { get; }
        [Name("GolfFlag")] public static extern double GolfFlag { get; }
        [Name("Granger2")] public static extern double Granger2 { get; }
        [Name("GrCovertOps")] public static extern double GrCovertOps { get; }
        [Name("GreenAndFriendly")] public static extern double GreenAndFriendly { get; }
        [Name("GreenAndNetPlayer1")] public static extern double GreenAndNetPlayer1 { get; }
        [Name("GreenAndNetPlayer2")] public static extern double GreenAndNetPlayer2 { get; }
        [Name("GreenAndNetPlayer3")] public static extern double GreenAndNetPlayer3 { get; }
        [Name("GrMocUpgrade")] public static extern double GrMocUpgrade { get; }
        [Name("GrWUpgrade")] public static extern double GrWUpgrade { get; }
        [Name("GrWvm1")] public static extern double GrWvm1 { get; }
        [Name("GrWvm2")] public static extern double GrWvm2 { get; }
        [Name("GrWvm3")] public static extern double GrWvm3 { get; }
        [Name("GrWvm4")] public static extern double GrWvm4 { get; }
        [Name("GrWvm5")] public static extern double GrWvm5 { get; }
        [Name("GrWvm6")] public static extern double GrWvm6 { get; }
        [Name("Guncar")] public static extern double Guncar { get; }
        [Name("GunShop")] public static extern double GunShop { get; }
        [Name("HandcuffKeysBikers")] public static extern double HandcuffKeysBikers { get; }
        [Name("HandcuffKeysVagos")] public static extern double HandcuffKeysVagos { get; }
        [Name("HandcuffsClosedBikers")] public static extern double HandcuffsClosedBikers { get; }
        [Name("HandcuffsClosedVagos")] public static extern double HandcuffsClosedVagos { get; }
        [Name("Hangar")] public static extern double Hangar { get; }
        [Name("HangarForSale")] public static extern double HangarForSale { get; }
        [Name("Heist")] public static extern double Heist { get; }
        [Name("HeistDiamond")] public static extern double HeistDiamond { get; }
        [Name("HeistDiamondUnavailable")] public static extern double HeistDiamondUnavailable { get; }
        [Name("HeistDoomsday")] public static extern double HeistDoomsday { get; }
        [Name("HeistDoomsdayUnavailable")] public static extern double HeistDoomsdayUnavailable { get; }
        [Name("HeistIsland")] public static extern double HeistIsland { get; }
        [Name("HeistIslandUnavailable")] public static extern double HeistIslandUnavailable { get; }
        [Name("HeistPrep")] public static extern double HeistPrep { get; }
        [Name("Helicopter")] public static extern double Helicopter { get; }
        [Name("Helipad")] public static extern double Helipad { get; }
        [Name("HelipadForSale")] public static extern double HelipadForSale { get; }
        [Name("Higher")] public static extern double Higher { get; }
        [Name("HigherAI")] public static extern double HigherAI { get; }
        [Name("Hooker")] public static extern double Hooker { get; }
        [Name("Horde")] public static extern double Horde { get; }
        [Name("Hospital")] public static extern double Hospital { get; }
        [Name("HotProperty")] public static extern double HotProperty { get; }
        [Name("Hunting")] public static extern double Hunting { get; }
        [Name("HuntTheBoss")] public static extern double HuntTheBoss { get; }
        [Name("IllegalParking")] public static extern double IllegalParking { get; }
        [Name("Incapacitated")] public static extern double Incapacitated { get; }
        [Name("InfoIcon")] public static extern double InfoIcon { get; }
        [Name("InternetCafe")] public static extern double InternetCafe { get; }
        [Name("IslandHeistPrep")] public static extern double IslandHeistPrep { get; }
        [Name("IslandParty")] public static extern double IslandParty { get; }
        [Name("JerryCan")] public static extern double JerryCan { get; }
        [Name("JewelryHeist")] public static extern double JewelryHeist { get; }
        [Name("Josh")] public static extern double Josh { get; }
        [Name("Jubilee")] public static extern double Jubilee { get; }
        [Name("Juggernaut")] public static extern double Juggernaut { get; }
        [Name("Junkyard")] public static extern double Junkyard { get; }
        [Name("KartModern")] public static extern double KartModern { get; }
        [Name("KartRetro")] public static extern double KartRetro { get; }
        [Name("KeyCard")] public static extern double KeyCard { get; }
        [Name("KeyPad")] public static extern double KeyPad { get; }
        [Name("KingOfTheCastle")] public static extern double KingOfTheCastle { get; }
        [Name("KingOfTheHill")] public static extern double KingOfTheHill { get; }
        [Name("KingOfTheHillTeams")] public static extern double KingOfTheHillTeams { get; }
        [Name("LamarFamily")] public static extern double LamarFamily { get; }
        [Name("Laptop")] public static extern double Laptop { get; }
        [Name("LastTeamStanding")] public static extern double LastTeamStanding { get; }
        [Name("LesterFamily")] public static extern double LesterFamily { get; }
        [Name("LevelInside")] public static extern double LevelInside { get; }
        [Name("Limo")] public static extern double Limo { get; }
        [Name("Lower")] public static extern double Lower { get; }
        [Name("LowerAI")] public static extern double LowerAI { get; }
        [Name("MartinMadrazzo")] public static extern double MartinMadrazzo { get; }
        [Name("Maryann")] public static extern double Maryann { get; }
        [Name("Mask")] public static extern double Mask { get; }
        [Name("MichaelFamily")] public static extern double MichaelFamily { get; }
        [Name("MichaelFamilyExile")] public static extern double MichaelFamilyExile { get; }
        [Name("MichaelTrevorFamily")] public static extern double MichaelTrevorFamily { get; }
        [Name("MilitaryQuad")] public static extern double MilitaryQuad { get; }
        [Name("MilitaryTruck")] public static extern double MilitaryTruck { get; }
        [Name("Minigun2")] public static extern double Minigun2 { get; }
        [Name("MiniSub")] public static extern double MiniSub { get; }
        [Name("Minute")] public static extern double Minute { get; }
        [Name("Mission1")] public static extern double Mission1 { get; }
        [Name("Mission1to2")] public static extern double Mission1to2 { get; }
        [Name("Mission2")] public static extern double Mission2 { get; }
        [Name("Mission2to12")] public static extern double Mission2to12 { get; }
        [Name("Mission2to16")] public static extern double Mission2to16 { get; }
        [Name("Mission2to4")] public static extern double Mission2to4 { get; }
        [Name("Mission2to8")] public static extern double Mission2to8 { get; }
        [Name("MissionBikers1")] public static extern double MissionBikers1 { get; }
        [Name("MissionBikers1to2")] public static extern double MissionBikers1to2 { get; }
        [Name("MissionBikers2")] public static extern double MissionBikers2 { get; }
        [Name("MissionBikers2to12")] public static extern double MissionBikers2to12 { get; }
        [Name("MissionBikers2to16")] public static extern double MissionBikers2to16 { get; }
        [Name("MissionBikers2to4")] public static extern double MissionBikers2to4 { get; }
        [Name("MissionBikers2to8")] public static extern double MissionBikers2to8 { get; }
        [Name("MissionCops1")] public static extern double MissionCops1 { get; }
        [Name("MissionCops1to2")] public static extern double MissionCops1to2 { get; }
        [Name("MissionCops2")] public static extern double MissionCops2 { get; }
        [Name("MissionCops2to12")] public static extern double MissionCops2to12 { get; }
        [Name("MissionCops2to16")] public static extern double MissionCops2to16 { get; }
        [Name("MissionCops2to4")] public static extern double MissionCops2to4 { get; }
        [Name("MissionCops2to8")] public static extern double MissionCops2to8 { get; }
        [Name("MissionVagos1")] public static extern double MissionVagos1 { get; }
        [Name("MissionVagos1to2")] public static extern double MissionVagos1to2 { get; }
        [Name("MissionVagos2")] public static extern double MissionVagos2 { get; }
        [Name("MissionVagos2to12")] public static extern double MissionVagos2to12 { get; }
        [Name("MissionVagos2to16")] public static extern double MissionVagos2to16 { get; }
        [Name("MissionVagos2to4")] public static extern double MissionVagos2to4 { get; }
        [Name("MissionVagos2to8")] public static extern double MissionVagos2to8 { get; }
        [Name("Monroe")] public static extern double Monroe { get; }
        [Name("MovieCollectibles")] public static extern double MovieCollectibles { get; }
        [Name("MPCrew")] public static extern double MPCrew { get; }
        [Name("MPFriend")] public static extern double MPFriend { get; }
        [Name("MPFriendlies")] public static extern double MPFriendlies { get; }
        [Name("MPHeist")] public static extern double MPHeist { get; }
        [Name("MPLamar")] public static extern double MPLamar { get; }
        [Name("MPNoise")] public static extern double MPNoise { get; }
        [Name("MusicStudio")] public static extern double MusicStudio { get; }
        [Name("MusicVenue")] public static extern double MusicVenue { get; }
        [Name("NetPlayer1AndNetPlayer2")] public static extern double NetPlayer1AndNetPlayer2 { get; }
        [Name("NetPlayer1AndNetPlayer3")] public static extern double NetPlayer1AndNetPlayer3 { get; }
        [Name("NhpBag")] public static extern double NhpBag { get; }
        [Name("NhpBase")] public static extern double NhpBase { get; }
        [Name("NhpCCTV")] public static extern double NhpCCTV { get; }
        [Name("NhpChest")] public static extern double NhpChest { get; }
        [Name("NhpMgFirewall")] public static extern double NhpMgFirewall { get; }
        [Name("NhpMgMirRotate")] public static extern double NhpMgMirRotate { get; }
        [Name("NhpMgMirStatic")] public static extern double NhpMgMirStatic { get; }
        [Name("NhpMgNode")] public static extern double NhpMgNode { get; }
        [Name("NhpMgProxy")] public static extern double NhpMgProxy { get; }
        [Name("NhpOrbit")] public static extern double NhpOrbit { get; }
        [Name("NhpOverlay")] public static extern double NhpOverlay { get; }
        [Name("NhpStarterpack")] public static extern double NhpStarterpack { get; }
        [Name("NhpTurret")] public static extern double NhpTurret { get; }
        [Name("NhpTurretConsole")] public static extern double NhpTurretConsole { get; }
        [Name("NhpVeh1")] public static extern double NhpVeh1 { get; }
        [Name("NhpWp1")] public static extern double NhpWp1 { get; }
        [Name("NhpWp2")] public static extern double NhpWp2 { get; }
        [Name("NhpWp3")] public static extern double NhpWp3 { get; }
        [Name("NhpWp4")] public static extern double NhpWp4 { get; }
        [Name("NhpWp5")] public static extern double NhpWp5 { get; }
        [Name("NhpWp6")] public static extern double NhpWp6 { get; }
        [Name("NhpWp7")] public static extern double NhpWp7 { get; }
        [Name("NhpWp8")] public static extern double NhpWp8 { get; }
        [Name("NhpWp9")] public static extern double NhpWp9 { get; }
        [Name("NiceHouseHeist")] public static extern double NiceHouseHeist { get; }
        [Name("North")] public static extern double North { get; }
        [Name("ObjectiveBlue")] public static extern double ObjectiveBlue { get; }
        [Name("ObjectiveGreen")] public static extern double ObjectiveGreen { get; }
        [Name("ObjectiveRed")] public static extern double ObjectiveRed { get; }
        [Name("ObjectiveYellow")] public static extern double ObjectiveYellow { get; }
        [Name("Office")] public static extern double Office { get; }
        [Name("OfficeForSale")] public static extern double OfficeForSale { get; }
        [Name("OffRoadRacing")] public static extern double OffRoadRacing { get; }
        [Name("Omega")] public static extern double Omega { get; }
        [Name("OnMission")] public static extern double OnMission { get; }
        [Name("OnMissionCops")] public static extern double OnMissionCops { get; }
        [Name("OnMissionLost")] public static extern double OnMissionLost { get; }
        [Name("OnMissionVagos")] public static extern double OnMissionVagos { get; }
        [Name("Oppressor2")] public static extern double Oppressor2 { get; }
        [Name("OverlayJammed")] public static extern double OverlayJammed { get; }
        [Name("Package")] public static extern double Package { get; }
        [Name("Packer")] public static extern double Packer { get; }
        [Name("Painting")] public static extern double Painting { get; }
        [Name("Paparazzo")] public static extern double Paparazzo { get; }
        [Name("Parachute")] public static extern double Parachute { get; }
        [Name("Passive")] public static extern double Passive { get; }
        [Name("Password")] public static extern double Password { get; }
        [Name("Patriot3")] public static extern double Patriot3 { get; }
        [Name("PatrolBoat")] public static extern double PatrolBoat { get; }
        [Name("Payphone")] public static extern double Payphone { get; }
        [Name("PedE")] public static extern double PedE { get; }
        [Name("PedR")] public static extern double PedR { get; }
        [Name("PennedIn")] public static extern double PennedIn { get; }
        [Name("PickupAccelerator")] public static extern double PickupAccelerator { get; }
        [Name("PickupArmoured")] public static extern double PickupArmoured { get; }
        [Name("PickupBeast")] public static extern double PickupBeast { get; }
        [Name("PickupBomb")] public static extern double PickupBomb { get; }
        [Name("PickupDeadline")] public static extern double PickupDeadline { get; }
        [Name("PickupDetonator")] public static extern double PickupDetonator { get; }
        [Name("PickupDtbBlastDecrease")] public static extern double PickupDtbBlastDecrease { get; }
        [Name("PickupDtbBlastIncrease")] public static extern double PickupDtbBlastIncrease { get; }
        [Name("PickupDtbBombDecrease")] public static extern double PickupDtbBombDecrease { get; }
        [Name("PickupDtbBombIncrease")] public static extern double PickupDtbBombIncrease { get; }
        [Name("PickupDtbHealth")] public static extern double PickupDtbHealth { get; }
        [Name("PickupGhost")] public static extern double PickupGhost { get; }
        [Name("PickupHidden")] public static extern double PickupHidden { get; }
        [Name("PickupHomingRocket")] public static extern double PickupHomingRocket { get; }
        [Name("PickupJump")] public static extern double PickupJump { get; }
        [Name("PickupMachinegun")] public static extern double PickupMachinegun { get; }
        [Name("PickupParachute")] public static extern double PickupParachute { get; }
        [Name("PickupRandom")] public static extern double PickupRandom { get; }
        [Name("PickupRepair")] public static extern double PickupRepair { get; }
        [Name("PickupRocketBoost")] public static extern double PickupRocketBoost { get; }
        [Name("PickupSlowTime")] public static extern double PickupSlowTime { get; }
        [Name("PickupSwap")] public static extern double PickupSwap { get; }
        [Name("PickupThermal")] public static extern double PickupThermal { get; }
        [Name("PickupTime10")] public static extern double PickupTime10 { get; }
        [Name("PickupTime15")] public static extern double PickupTime15 { get; }
        [Name("PickupTime20")] public static extern double PickupTime20 { get; }
        [Name("PickupTime30")] public static extern double PickupTime30 { get; }
        [Name("PickupTime5")] public static extern double PickupTime5 { get; }
        [Name("PickupWeed")] public static extern double PickupWeed { get; }
        [Name("PickupZoned")] public static extern double PickupZoned { get; }
        [Name("Placeholder6")] public static extern double Placeholder6 { get; }
        [Name("Placeholder7")] public static extern double Placeholder7 { get; }
        [Name("Placeholder8")] public static extern double Placeholder8 { get; }
        [Name("Placeholder9")] public static extern double Placeholder9 { get; }
        [Name("PlaneDrop")] public static extern double PlaneDrop { get; }
        [Name("PlanningLocations")] public static extern double PlanningLocations { get; }
        [Name("PlayerBoat")] public static extern double PlayerBoat { get; }
        [Name("PlayerGunCar")] public static extern double PlayerGunCar { get; }
        [Name("PlayerHeli")] public static extern double PlayerHeli { get; }
        [Name("PlayerJet")] public static extern double PlayerJet { get; }
        [Name("PlayerKing")] public static extern double PlayerKing { get; }
        [Name("PlayerPlane")] public static extern double PlayerPlane { get; }
        [Name("PlayerStateArrested")] public static extern double PlayerStateArrested { get; }
        [Name("PlayerStateCustody")] public static extern double PlayerStateCustody { get; }
        [Name("PlayerStateDriving")] public static extern double PlayerStateDriving { get; }
        [Name("PlayerStateKeyholder")] public static extern double PlayerStateKeyholder { get; }
        [Name("PlayerStatePartner")] public static extern double PlayerStatePartner { get; }
        [Name("PointOfInterest")] public static extern double PointOfInterest { get; }
        [Name("Police")] public static extern double Police { get; }
        [Name("PoliceChase")] public static extern double PoliceChase { get; }
        [Name("PoliceHeli")] public static extern double PoliceHeli { get; }
        [Name("PoliceHeliSpin")] public static extern double PoliceHeliSpin { get; }
        [Name("PolicePed")] public static extern double PolicePed { get; }
        [Name("PolicePlaneMove")] public static extern double PolicePlaneMove { get; }
        [Name("PoliceStation")] public static extern double PoliceStation { get; }
        [Name("PoliceStationBlue")] public static extern double PoliceStationBlue { get; }
        [Name("PoliceStationDropoff")] public static extern double PoliceStationDropoff { get; }
        [Name("Pool")] public static extern double Pool { get; }
        [Name("PowerSwitch")] public static extern double PowerSwitch { get; }
        [Name("PrizeCar")] public static extern double PrizeCar { get; }
        [Name("ProductionCrack")] public static extern double ProductionCrack { get; }
        [Name("ProductionFakeId")] public static extern double ProductionFakeId { get; }
        [Name("ProductionMeth")] public static extern double ProductionMeth { get; }
        [Name("ProductionMoney")] public static extern double ProductionMoney { get; }
        [Name("ProductionWeed")] public static extern double ProductionWeed { get; }
        [Name("Property")] public static extern double Property { get; }
        [Name("PropertyBunker")] public static extern double PropertyBunker { get; }
        [Name("PropertyForSale")] public static extern double PropertyForSale { get; }
        [Name("PropertyTakeover")] public static extern double PropertyTakeover { get; }
        [Name("PropertyTakeoverBikers")] public static extern double PropertyTakeoverBikers { get; }
        [Name("PropertyTakeoverCops")] public static extern double PropertyTakeoverCops { get; }
        [Name("PropertyTakeoverVagos")] public static extern double PropertyTakeoverVagos { get; }
        [Name("PursuitSeries")] public static extern double PursuitSeries { get; }
        [Name("Quad")] public static extern double Quad { get; }
        [Name("Race")] public static extern double Race { get; }
        [Name("RaceAir")] public static extern double RaceAir { get; }
        [Name("RaceBike")] public static extern double RaceBike { get; }
        [Name("Raceflag")] public static extern double Raceflag { get; }
        [Name("RaceFoot")] public static extern double RaceFoot { get; }
        [Name("RaceLand")] public static extern double RaceLand { get; }
        [Name("RaceOpenWheel")] public static extern double RaceOpenWheel { get; }
        [Name("RaceOrganiser")] public static extern double RaceOrganiser { get; }
        [Name("RaceSea")] public static extern double RaceSea { get; }
        [Name("RaceStunt")] public static extern double RaceStunt { get; }
        [Name("RaceTf")] public static extern double RaceTf { get; }
        [Name("RaceWars")] public static extern double RaceWars { get; }
        [Name("Radius")] public static extern double Radius { get; }
        [Name("RadiusOutline")] public static extern double RadiusOutline { get; }
        [Name("Rampage")] public static extern double Rampage { get; }
        [Name("RandomCharacter")] public static extern double RandomCharacter { get; }
        [Name("RandomFemale")] public static extern double RandomFemale { get; }
        [Name("RandomMale")] public static extern double RandomMale { get; }
        [Name("Rappel")] public static extern double Rappel { get; }
        [Name("RappelGear")] public static extern double RappelGear { get; }
        [Name("RappelPoint")] public static extern double RappelPoint { get; }
        [Name("RCTank")] public static extern double RCTank { get; }
        [Name("RCTimeTrials")] public static extern double RCTimeTrials { get; }
        [Name("RegPapers")] public static extern double RegPapers { get; }
        [Name("Repair")] public static extern double Repair { get; }
        [Name("RetroSportsCar")] public static extern double RetroSportsCar { get; }
        [Name("Rockets")] public static extern double Rockets { get; }
        [Name("Ron")] public static extern double Ron { get; }
        [Name("Roulette0")] public static extern double Roulette0 { get; }
        [Name("Roulette00")] public static extern double Roulette00 { get; }
        [Name("Roulette1")] public static extern double Roulette1 { get; }
        [Name("Roulette10")] public static extern double Roulette10 { get; }
        [Name("Roulette11")] public static extern double Roulette11 { get; }
        [Name("Roulette12")] public static extern double Roulette12 { get; }
        [Name("Roulette13")] public static extern double Roulette13 { get; }
        [Name("Roulette14")] public static extern double Roulette14 { get; }
        [Name("Roulette15")] public static extern double Roulette15 { get; }
        [Name("Roulette16")] public static extern double Roulette16 { get; }
        [Name("Roulette17")] public static extern double Roulette17 { get; }
        [Name("Roulette18")] public static extern double Roulette18 { get; }
        [Name("Roulette19")] public static extern double Roulette19 { get; }
        [Name("Roulette2")] public static extern double Roulette2 { get; }
        [Name("Roulette20")] public static extern double Roulette20 { get; }
        [Name("Roulette21")] public static extern double Roulette21 { get; }
        [Name("Roulette22")] public static extern double Roulette22 { get; }
        [Name("Roulette23")] public static extern double Roulette23 { get; }
        [Name("Roulette24")] public static extern double Roulette24 { get; }
        [Name("Roulette25")] public static extern double Roulette25 { get; }
        [Name("Roulette26")] public static extern double Roulette26 { get; }
        [Name("Roulette27")] public static extern double Roulette27 { get; }
        [Name("Roulette28")] public static extern double Roulette28 { get; }
        [Name("Roulette29")] public static extern double Roulette29 { get; }
        [Name("Roulette3")] public static extern double Roulette3 { get; }
        [Name("Roulette30")] public static extern double Roulette30 { get; }
        [Name("Roulette31")] public static extern double Roulette31 { get; }
        [Name("Roulette32")] public static extern double Roulette32 { get; }
        [Name("Roulette33")] public static extern double Roulette33 { get; }
        [Name("Roulette34")] public static extern double Roulette34 { get; }
        [Name("Roulette35")] public static extern double Roulette35 { get; }
        [Name("Roulette36")] public static extern double Roulette36 { get; }
        [Name("Roulette4")] public static extern double Roulette4 { get; }
        [Name("Roulette5")] public static extern double Roulette5 { get; }
        [Name("Roulette6")] public static extern double Roulette6 { get; }
        [Name("Roulette7")] public static extern double Roulette7 { get; }
        [Name("Roulette8")] public static extern double Roulette8 { get; }
        [Name("Roulette9")] public static extern double Roulette9 { get; }
        [Name("Rp")] public static extern double Rp { get; }
        [Name("Rucksack")] public static extern double Rucksack { get; }
        [Name("RuralBankHeist")] public static extern double RuralBankHeist { get; }
        [Name("Safe")] public static extern double Safe { get; }
        [Name("Safehouse")] public static extern double Safehouse { get; }
        [Name("ScubaGear")] public static extern double ScubaGear { get; }
        [Name("Seashark")] public static extern double Seashark { get; }
        [Name("Seasparrow2")] public static extern double Seasparrow2 { get; }
        [Name("SecurityContract")] public static extern double SecurityContract { get; }
        [Name("SecurityVan")] public static extern double SecurityVan { get; }
        [Name("SecuroServ")] public static extern double SecuroServ { get; }
        [Name("ShieldBikers")] public static extern double ShieldBikers { get; }
        [Name("ShieldCops")] public static extern double ShieldCops { get; }
        [Name("ShieldVagos")] public static extern double ShieldVagos { get; }
        [Name("ShippingContainer")] public static extern double ShippingContainer { get; }
        [Name("ShipWheel")] public static extern double ShipWheel { get; }
        [Name("ShootingRange")] public static extern double ShootingRange { get; }
        [Name("ShootingRangeGunShop")] public static extern double ShootingRangeGunShop { get; }
        [Name("Shrink")] public static extern double Shrink { get; }
        [Name("Sightseer")] public static extern double Sightseer { get; }
        [Name("SimeonFamily")] public static extern double SimeonFamily { get; }
        [Name("Slamvan2")] public static extern double Slamvan2 { get; }
        [Name("SmCargo")] public static extern double SmCargo { get; }
        [Name("SmHangar")] public static extern double SmHangar { get; }
        [Name("SmWp1")] public static extern double SmWp1 { get; }
        [Name("SmWp10")] public static extern double SmWp10 { get; }
        [Name("SmWp11")] public static extern double SmWp11 { get; }
        [Name("SmWp12")] public static extern double SmWp12 { get; }
        [Name("SmWp13")] public static extern double SmWp13 { get; }
        [Name("SmWp14")] public static extern double SmWp14 { get; }
        [Name("SmWp2")] public static extern double SmWp2 { get; }
        [Name("SmWp3")] public static extern double SmWp3 { get; }
        [Name("SmWp4")] public static extern double SmWp4 { get; }
        [Name("SmWp5")] public static extern double SmWp5 { get; }
        [Name("SmWp6")] public static extern double SmWp6 { get; }
        [Name("SmWp7")] public static extern double SmWp7 { get; }
        [Name("SmWp8")] public static extern double SmWp8 { get; }
        [Name("SmWp9")] public static extern double SmWp9 { get; }
        [Name("Snitch")] public static extern double Snitch { get; }
        [Name("SnitchRed")] public static extern double SnitchRed { get; }
        [Name("SnowTruck")] public static extern double SnowTruck { get; }
        [Name("SolomonStrand")] public static extern double SolomonStrand { get; }
        [Name("SpawnPointPickup")] public static extern double SpawnPointPickup { get; }
        [Name("Spikes")] public static extern double Spikes { get; }
        [Name("SportsCar")] public static extern double SportsCar { get; }
        [Name("Squadee")] public static extern double Squadee { get; }
        [Name("Stairs")] public static extern double Stairs { get; }
        [Name("SteeringWheel")] public static extern double SteeringWheel { get; }
        [Name("Stinger")] public static extern double Stinger { get; }
        [Name("StreetRaceSeries")] public static extern double StreetRaceSeries { get; }
        [Name("StripClub")] public static extern double StripClub { get; }
        [Name("Stunt")] public static extern double Stunt { get; }
        [Name("StuntPremium")] public static extern double StuntPremium { get; }
        [Name("Sub")] public static extern double Sub { get; }
        [Name("Sub2")] public static extern double Sub2 { get; }
        [Name("SubControls")] public static extern double SubControls { get; }
        [Name("Submarine")] public static extern double Submarine { get; }
        [Name("SubMissile")] public static extern double SubMissile { get; }
        [Name("SubPeriscope")] public static extern double SubPeriscope { get; }
        [Name("Supplies")] public static extern double Supplies { get; }
        [Name("SuvService")] public static extern double SuvService { get; }
        [Name("SwapCar")] public static extern double SwapCar { get; }
        [Name("Tank")] public static extern double Tank { get; }
        [Name("TargetA")] public static extern double TargetA { get; }
        [Name("TargetB")] public static extern double TargetB { get; }
        [Name("TargetC")] public static extern double TargetC { get; }
        [Name("TargetD")] public static extern double TargetD { get; }
        [Name("TargetE")] public static extern double TargetE { get; }
        [Name("TargetF")] public static extern double TargetF { get; }
        [Name("TargetG")] public static extern double TargetG { get; }
        [Name("TargetH")] public static extern double TargetH { get; }
        [Name("Tattoo")] public static extern double Tattoo { get; }
        [Name("Taxi")] public static extern double Taxi { get; }
        [Name("TeamDeathmatch")] public static extern double TeamDeathmatch { get; }
        [Name("Temp1")] public static extern double Temp1 { get; }
        [Name("Temp2")] public static extern double Temp2 { get; }
        [Name("Temp3")] public static extern double Temp3 { get; }
        [Name("Temp4")] public static extern double Temp4 { get; }
        [Name("Temp5")] public static extern double Temp5 { get; }
        [Name("Temp6")] public static extern double Temp6 { get; }
        [Name("Tennis")] public static extern double Tennis { get; }
        [Name("TerritoryLocked")] public static extern double TerritoryLocked { get; }
        [Name("TestCar")] public static extern double TestCar { get; }
        [Name("Testosterone")] public static extern double Testosterone { get; }
        [Name("TfCheckpoint")] public static extern double TfCheckpoint { get; }
        [Name("Tonya")] public static extern double Tonya { get; }
        [Name("Tow")] public static extern double Tow { get; }
        [Name("TowTruck")] public static extern double TowTruck { get; }
        [Name("Trailer")] public static extern double Trailer { get; }
        [Name("TrailerRamp")] public static extern double TrailerRamp { get; }
        [Name("Train")] public static extern double Train { get; }
        [Name("TrevorFamily")] public static extern double TrevorFamily { get; }
        [Name("TrevorFamilyExile")] public static extern double TrevorFamilyExile { get; }
        [Name("TrevorFamilyGrey")] public static extern double TrevorFamilyGrey { get; }
        [Name("TrevorFamilyRed")] public static extern double TrevorFamilyRed { get; }
        [Name("Triathlon")] public static extern double Triathlon { get; }
        [Name("TriathlonCycling")] public static extern double TriathlonCycling { get; }
        [Name("TriathlonSwimming")] public static extern double TriathlonSwimming { get; }
        [Name("Trophy")] public static extern double Trophy { get; }
        [Name("Truck")] public static extern double Truck { get; }
        [Name("TurretedLimo")] public static extern double TurretedLimo { get; }
        [Name("UFO")] public static extern double UFO { get; }
        [Name("UgcMission")] public static extern double UgcMission { get; }
        [Name("UnderwaterGate")] public static extern double UnderwaterGate { get; }
        [Name("UrbanWarfareVersus")] public static extern double UrbanWarfareVersus { get; }
        [Name("UsingMenu")] public static extern double UsingMenu { get; }
        [Name("Valkyrie2")] public static extern double Valkyrie2 { get; }
        [Name("VanKeys")] public static extern double VanKeys { get; }
        [Name("VehicleDeathmatch")] public static extern double VehicleDeathmatch { get; }
        [Name("VehicleForSale")] public static extern double VehicleForSale { get; }
        [Name("VinewoodTours")] public static extern double VinewoodTours { get; }
        [Name("VIP")] public static extern double VIP { get; }
        [Name("WantedRadius")] public static extern double WantedRadius { get; }
        [Name("Warehouse")] public static extern double Warehouse { get; }
        [Name("WarehouseForSale")] public static extern double WarehouseForSale { get; }
        [Name("WarehouseVehicle")] public static extern double WarehouseVehicle { get; }
        [Name("Waypoint")] public static extern double Waypoint { get; }
        [Name("WeaponAlien")] public static extern double WeaponAlien { get; }
        [Name("WeaponArmour")] public static extern double WeaponArmour { get; }
        [Name("WeaponAssaultRifle")] public static extern double WeaponAssaultRifle { get; }
        [Name("WeaponBat")] public static extern double WeaponBat { get; }
        [Name("WeaponGrenade")] public static extern double WeaponGrenade { get; }
        [Name("WeaponHealth")] public static extern double WeaponHealth { get; }
        [Name("WeaponHigher")] public static extern double WeaponHigher { get; }
        [Name("WeaponJerrycan")] public static extern double WeaponJerrycan { get; }
        [Name("WeaponKnife")] public static extern double WeaponKnife { get; }
        [Name("WeaponLives")] public static extern double WeaponLives { get; }
        [Name("WeaponLower")] public static extern double WeaponLower { get; }
        [Name("WeaponMinigun")] public static extern double WeaponMinigun { get; }
        [Name("WeaponMolotov")] public static extern double WeaponMolotov { get; }
        [Name("WeaponPistol")] public static extern double WeaponPistol { get; }
        [Name("WeaponRailgun")] public static extern double WeaponRailgun { get; }
        [Name("WeaponRocket")] public static extern double WeaponRocket { get; }
        [Name("WeaponShotgun")] public static extern double WeaponShotgun { get; }
        [Name("WeaponSmg")] public static extern double WeaponSmg { get; }
        [Name("WeaponSniper")] public static extern double WeaponSniper { get; }
        [Name("WeedStash")] public static extern double WeedStash { get; }
        [Name("Winky")] public static extern double Winky { get; }
        [Name("Yacht")] public static extern double Yacht { get; }
        [Name("YachtLocation")] public static extern double YachtLocation { get; }
        [Name("Yoga")] public static extern double Yoga { get; }
        [Name("Zhaba")] public static extern double Zhaba { get; }
        [Name("Ztype")] public static extern double Ztype { get; }
    }

    [External, Name("Program.RuntimeApi.BlipType")]
    public static class BlipType
    {
        public const string Value1 = "Vehicle";
        public const string Value11 = "Area";
        public const string Value12 = "Gallery";
        public const string Value13 = "PickupObject";
        public const string Value2 = "Ped";
        public const string Value3 = "Object";
        public const string Value4 = "Destination";
        public const string Value5 = "Cont";
        public const string Value6 = "PickupUnk";
        public const string Value7 = "Radius";
        public const string Value8 = "Pickup";
        public const string Value9 = "Cop";
        [Name("Area")] public static extern double Area { get; }
        [Name("Cont")] public static extern double Cont { get; }
        [Name("Cop")] public static extern double Cop { get; }
        [Name("Destination")] public static extern double Destination { get; }
        [Name("Gallery")] public static extern double Gallery { get; }
        [Name("Object")] public static extern double GameObject { get; }
        [Name("Ped")] public static extern double Ped { get; }
        [Name("Pickup")] public static extern double Pickup { get; }
        [Name("PickupObject")] public static extern double PickupObject { get; }
        [Name("PickupUnk")] public static extern double PickupUnk { get; }
        [Name("Radius")] public static extern double Radius { get; }
        [Name("Vehicle")] public static extern double Vehicle { get; }
    }

    [External, Name("Program.RuntimeApi.BodyPart")]
    public static class BodyPart
    {
        public const string Char451 = "Unknown";
        public const string Value0 = "Pelvis";
        public const string Value1 = "LeftHip";
        public const string Value10 = "UnderNeck";
        public const string Value11 = "LeftShoulder";
        public const string Value12 = "LeftUpperArm";
        public const string Value13 = "LeftElbow";
        public const string Value14 = "LeftWrist";
        public const string Value15 = "RightShoulder";
        public const string Value16 = "RightUpperArm";
        public const string Value17 = "RightElbow";
        public const string Value18 = "RightWrist";
        public const string Value19 = "Neck";
        public const string Value2 = "LeftLeg";
        public const string Value20 = "Head";
        public const string Value3 = "LeftFoot";
        public const string Value4 = "RightHip";
        public const string Value5 = "RightLeg";
        public const string Value6 = "RightFoot";
        public const string Value7 = "LowerTorso";
        public const string Value8 = "UpperTorso";
        public const string Value9 = "Chest";
        [Name("Chest")] public static extern double Chest { get; }
        [Name("Head")] public static extern double Head { get; }
        [Name("LeftElbow")] public static extern double LeftElbow { get; }
        [Name("LeftFoot")] public static extern double LeftFoot { get; }
        [Name("LeftHip")] public static extern double LeftHip { get; }
        [Name("LeftLeg")] public static extern double LeftLeg { get; }
        [Name("LeftShoulder")] public static extern double LeftShoulder { get; }
        [Name("LeftUpperArm")] public static extern double LeftUpperArm { get; }
        [Name("LeftWrist")] public static extern double LeftWrist { get; }
        [Name("LowerTorso")] public static extern double LowerTorso { get; }
        [Name("Neck")] public static extern double Neck { get; }
        [Name("Pelvis")] public static extern double Pelvis { get; }
        [Name("RightElbow")] public static extern double RightElbow { get; }
        [Name("RightFoot")] public static extern double RightFoot { get; }
        [Name("RightHip")] public static extern double RightHip { get; }
        [Name("RightLeg")] public static extern double RightLeg { get; }
        [Name("RightShoulder")] public static extern double RightShoulder { get; }
        [Name("RightUpperArm")] public static extern double RightUpperArm { get; }
        [Name("RightWrist")] public static extern double RightWrist { get; }
        [Name("UnderNeck")] public static extern double UnderNeck { get; }
        [Name("Unknown")] public static extern dynamic Unknown { get; }
        [Name("UpperTorso")] public static extern double UpperTorso { get; }
    }

    [External, Name("Program.RuntimeApi.CheckpointType")]
    public static class CheckpointType
    {
        [Name("Checkerboard")] public static extern double Checkerboard { get; }
        [Name("CycleArrow")] public static extern double CycleArrow { get; }
        [Name("Cylinder")] public static extern double Cylinder { get; }
        [Name("Cylinder1")] public static extern double Cylinder1 { get; }
        [Name("Cylinder2")] public static extern double Cylinder2 { get; }
        [Name("Cylinder3")] public static extern double Cylinder3 { get; }
        [Name("Cylinder4")] public static extern double Cylinder4 { get; }
        [Name("Cylinder5")] public static extern double Cylinder5 { get; }
        [Name("CylinderCheckerboard")] public static extern double CylinderCheckerboard { get; }
        [Name("CylinderCheckerboard2")] public static extern double CylinderCheckerboard2 { get; }
        [Name("CylinderCheckerboard3")] public static extern double CylinderCheckerboard3 { get; }
        [Name("CylinderCheckerboard4")] public static extern double CylinderCheckerboard4 { get; }
        [Name("CylinderCheckerboard5")] public static extern double CylinderCheckerboard5 { get; }
        [Name("CylinderCycleArrow")] public static extern double CylinderCycleArrow { get; }
        [Name("CylinderCycleArrow2")] public static extern double CylinderCycleArrow2 { get; }
        [Name("CylinderCycleArrow3")] public static extern double CylinderCycleArrow3 { get; }
        [Name("CylinderCycleArrow4")] public static extern double CylinderCycleArrow4 { get; }
        [Name("CylinderCycleArrow5")] public static extern double CylinderCycleArrow5 { get; }
        [Name("CylinderDoubleArrow")] public static extern double CylinderDoubleArrow { get; }
        [Name("CylinderDoubleArrow2")] public static extern double CylinderDoubleArrow2 { get; }
        [Name("CylinderDoubleArrow3")] public static extern double CylinderDoubleArrow3 { get; }
        [Name("CylinderDoubleArrow4")] public static extern double CylinderDoubleArrow4 { get; }
        [Name("CylinderDoubleArrow5")] public static extern double CylinderDoubleArrow5 { get; }
        [Name("CylinderSingleArrow")] public static extern double CylinderSingleArrow { get; }
        [Name("CylinderSingleArrow2")] public static extern double CylinderSingleArrow2 { get; }
        [Name("CylinderSingleArrow3")] public static extern double CylinderSingleArrow3 { get; }
        [Name("CylinderSingleArrow4")] public static extern double CylinderSingleArrow4 { get; }
        [Name("CylinderSingleArrow5")] public static extern double CylinderSingleArrow5 { get; }
        [Name("CylinderTripleArrow")] public static extern double CylinderTripleArrow { get; }
        [Name("CylinderTripleArrow2")] public static extern double CylinderTripleArrow2 { get; }
        [Name("CylinderTripleArrow3")] public static extern double CylinderTripleArrow3 { get; }
        [Name("CylinderTripleArrow4")] public static extern double CylinderTripleArrow4 { get; }
        [Name("CylinderTripleArrow5")] public static extern double CylinderTripleArrow5 { get; }
        [Name("CylinderWrench")] public static extern double CylinderWrench { get; }
        [Name("CylinderWrench2")] public static extern double CylinderWrench2 { get; }
        [Name("DoubleArrow")] public static extern double DoubleArrow { get; }
        [Name("Empty")] public static extern double Empty { get; }
        [Name("Empty2")] public static extern double Empty2 { get; }
        [Name("Empty3")] public static extern double Empty3 { get; }
        [Name("Empty4")] public static extern double Empty4 { get; }
        [Name("Empty5")] public static extern double Empty5 { get; }
        [Name("Empty6")] public static extern double Empty6 { get; }
        [Name("Ring")] public static extern double Ring { get; }
        [Name("RingBicycle")] public static extern double RingBicycle { get; }
        [Name("RingBike")] public static extern double RingBike { get; }
        [Name("RingBoat")] public static extern double RingBoat { get; }
        [Name("RingCar")] public static extern double RingCar { get; }
        [Name("RingCheckerboard")] public static extern double RingCheckerboard { get; }
        [Name("RingChopper")] public static extern double RingChopper { get; }
        [Name("RingCycleArrow")] public static extern double RingCycleArrow { get; }
        [Name("RingDollar")] public static extern double RingDollar { get; }
        [Name("RingDoubleArrow")] public static extern double RingDoubleArrow { get; }
        [Name("RingJetpack")] public static extern double RingJetpack { get; }
        [Name("RingParachute")] public static extern double RingParachute { get; }
        [Name("RingPlane")] public static extern double RingPlane { get; }
        [Name("RingPlaneDown")] public static extern double RingPlaneDown { get; }
        [Name("RingPlaneLeft")] public static extern double RingPlaneLeft { get; }
        [Name("RingPlaneRight")] public static extern double RingPlaneRight { get; }
        [Name("RingPlaneUp")] public static extern double RingPlaneUp { get; }
        [Name("RingQuestionMark")] public static extern double RingQuestionMark { get; }
        [Name("RingSingleArrow")] public static extern double RingSingleArrow { get; }
        [Name("RingTripleArrow")] public static extern double RingTripleArrow { get; }
        [Name("RingTruck")] public static extern double RingTruck { get; }
        [Name("RingWhirl")] public static extern double RingWhirl { get; }
        [Name("RingWolf")] public static extern double RingWolf { get; }
        [Name("SingleArrow")] public static extern double SingleArrow { get; }
        [Name("TripleArrow")] public static extern double TripleArrow { get; }
    }

    [External, Name("Program.RuntimeApi.CloudAuthResult")]
    public static class CloudAuthResult
    {
        public const string Value0 = "Success";
        public const string Value1 = "NoBenefit";
        public const string Value2 = "VerifyFailed";
        [Name("NoBenefit")] public static extern double NoBenefit { get; }
        [Name("Success")] public static extern double Success { get; }
        [Name("VerifyFailed")] public static extern double VerifyFailed { get; }
    }

    [External, Name("Program.RuntimeApi.ColShapeType")]
    public static class ColShapeType
    {
        [Name("CheckpointCylinder")] public static extern double CheckpointCylinder { get; }
        [Name("Circle")] public static extern double Circle { get; }
        [Name("Cuboid")] public static extern double Cuboid { get; }
        [Name("Cylinder")] public static extern double Cylinder { get; }
        [Name("Polygon")] public static extern double Polygon { get; }
        [Name("Rectangle")] public static extern double Rectangle { get; }
        [Name("Sphere")] public static extern double Sphere { get; }
    }

    [External, Name("Program.RuntimeApi.ConnectDeniedReason")]
    public static class ConnectDeniedReason
    {
        [Name("DEBUG_NOT_ALLOWED")] public static extern double DEBUG_NOT_ALLOWED { get; }
        [Name("WRONG_BRANCH")] public static extern double WRONG_BRANCH { get; }
        [Name("WRONG_CDN_URL")] public static extern double WRONG_CDN_URL { get; }
        [Name("WRONG_PASSWORD")] public static extern double WRONG_PASSWORD { get; }
        [Name("WRONG_VERSION")] public static extern double WRONG_VERSION { get; }
    }

    [External, Name("Program.RuntimeApi.Event")]
    public static class Event
    {
        [Name("anyResourceError")] public static extern string AnyResourceError { get; }
        [Name("anyResourceStart")] public static extern string AnyResourceStart { get; }
        [Name("anyResourceStop")] public static extern string AnyResourceStop { get; }
        [Name("baseObjectCreate")] public static extern string BaseObjectCreate { get; }
        [Name("baseObjectRemove")] public static extern string BaseObjectRemove { get; }
        [Name("clientDeleteObject")] public static extern string ClientDeleteObject { get; }
        [Name("clientRequestObject")] public static extern string ClientRequestObject { get; }
        [Name("connectionQueueAdd")] public static extern string ConnectionQueueAdd { get; }
        [Name("connectionQueueRemove")] public static extern string ConnectionQueueRemove { get; }
        [Name("consoleCommand")] public static extern string ConsoleCommand { get; }
        [Name("entityCreating")] public static extern string EntityCreating { get; }
        [Name("entityEnterColshape")] public static extern string EntityEnterColshape { get; }
        [Name("entityLeaveColshape")] public static extern string EntityLeaveColshape { get; }
        [Name("entityModelMissing")] public static extern string EntityModelMissing { get; }
        [Name("entityStreamIn")] public static extern string EntityStreamIn { get; }
        [Name("entityStreamOut")] public static extern string EntityStreamOut { get; }
        [Name("explosion")] public static extern string Explosion { get; }
        [Name("givePedScriptedTask")] public static extern string GivePedScriptedTask { get; }
        [Name("globalMetaChange")] public static extern string GlobalMetaChange { get; }
        [Name("globalSyncedMetaChange")] public static extern string GlobalSyncedMetaChange { get; }
        [Name("localMetaChange")] public static extern string LocalMetaChange { get; }
        [Name("metaChange")] public static extern string MetaChange { get; }
        [Name("nativeVehicleCreated")] public static extern string NativeVehicleCreated { get; }
        [Name("nativeVehicleOwnerChanged")] public static extern string NativeVehicleOwnerChanged { get; }
        [Name("nativeVehicleRemoved")] public static extern string NativeVehicleRemoved { get; }
        [Name("netOwnerChange")] public static extern string NetOwnerChange { get; }
        [Name("pedDamage")] public static extern string PedDamage { get; }
        [Name("pedDeath")] public static extern string PedDeath { get; }
        [Name("pedHeal")] public static extern string PedHeal { get; }
        [Name("playerAnimationChange")] public static extern string PlayerAnimationChange { get; }
        [Name("playerChangedNativeVehicleSeat")] public static extern string PlayerChangedNativeVehicleSeat { get; }
        [Name("playerChangedVehicleSeat")] public static extern string PlayerChangedVehicleSeat { get; }
        [Name("playerChangeVehicleSeat")] public static extern string PlayerChangeVehicleSeat { get; }
        [Name("playerConnect")] public static extern string PlayerConnect { get; }
        [Name("playerConnectDenied")] public static extern string PlayerConnectDenied { get; }
        [Name("playerDamage")] public static extern string PlayerDamage { get; }
        [Name("playerDeath")] public static extern string PlayerDeath { get; }
        [Name("playerDimensionChange")] public static extern string PlayerDimensionChange { get; }
        [Name("playerDisconnect")] public static extern string PlayerDisconnect { get; }
        [Name("playerEnteredNativeVehicle")] public static extern string PlayerEnteredNativeVehicle { get; }
        [Name("playerEnteredVehicle")] public static extern string PlayerEnteredVehicle { get; }
        [Name("playerEnteringVehicle")] public static extern string PlayerEnteringVehicle { get; }
        [Name("playerEnterVehicle")] public static extern string PlayerEnterVehicle { get; }
        [Name("playerHeal")] public static extern string PlayerHeal { get; }
        [Name("playerInteriorChange")] public static extern string PlayerInteriorChange { get; }
        [Name("playerLeaveVehicle")] public static extern string PlayerLeaveVehicle { get; }
        [Name("playerLeavingVehicle")] public static extern string PlayerLeavingVehicle { get; }
        [Name("playerLeftNativeVehicle")] public static extern string PlayerLeftNativeVehicle { get; }
        [Name("playerLeftVehicle")] public static extern string PlayerLeftVehicle { get; }
        [Name("playerReady")] public static extern string PlayerReady { get; }
        [Name("playerRequestControl")] public static extern string PlayerRequestControl { get; }
        [Name("playerSpawn")] public static extern string PlayerSpawn { get; }
        [Name("playerWeaponChange")] public static extern string PlayerWeaponChange { get; }
        [Name("removeEntity")] public static extern string RemoveEntity { get; }
        [Name("requestSyncedScene")] public static extern string RequestSyncedScene { get; }
        [Name("resourceError")] public static extern string ResourceError { get; }
        [Name("resourceStart")] public static extern string ResourceStart { get; }
        [Name("resourceStop")] public static extern string ResourceStop { get; }
        [Name("serverStarted")] public static extern string ServerStarted { get; }
        [Name("startFire")] public static extern string StartFire { get; }
        [Name("startProjectile")] public static extern string StartProjectile { get; }
        [Name("startSyncedScene")] public static extern string StartSyncedScene { get; }
        [Name("stopSyncedScene")] public static extern string StopSyncedScene { get; }
        [Name("streamSyncedMetaChange")] public static extern string StreamSyncedMetaChange { get; }
        [Name("syncedMetaChange")] public static extern string SyncedMetaChange { get; }
        [Name("updateSyncedScene")] public static extern string UpdateSyncedScene { get; }
        [Name("vehicleAttach")] public static extern string VehicleAttach { get; }
        [Name("vehicleDamage")] public static extern string VehicleDamage { get; }
        [Name("vehicleDestroy")] public static extern string VehicleDestroy { get; }
        [Name("vehicleDetach")] public static extern string VehicleDetach { get; }
        [Name("vehicleHorn")] public static extern string VehicleHorn { get; }
        [Name("vehicleSiren")] public static extern string VehicleSiren { get; }
        [Name("voiceConnection")] public static extern string VoiceConnection { get; }
        [Name("weaponDamage")] public static extern string WeaponDamage { get; }
    }

    [External, Name("Program.RuntimeApi.ExplosionType")]
    public static class ExplosionType
    {
        [Name("Barrel")] public static extern double Barrel { get; }
        [Name("Bike")] public static extern double Bike { get; }
        [Name("Blimp")] public static extern double Blimp { get; }
        [Name("Boat")] public static extern double Boat { get; }
        [Name("Bullet")] public static extern double Bullet { get; }
        [Name("BzGas")] public static extern double BzGas { get; }
        [Name("Car")] public static extern double Car { get; }
        [Name("DirFlame")] public static extern double DirFlame { get; }
        [Name("DirFlameExplode")] public static extern double DirFlameExplode { get; }
        [Name("DirGasCanister")] public static extern double DirGasCanister { get; }
        [Name("DirSteam")] public static extern double DirSteam { get; }
        [Name("DirWaterHydrant")] public static extern double DirWaterHydrant { get; }
        [Name("Extinguisher")] public static extern double Extinguisher { get; }
        [Name("Firework")] public static extern double Firework { get; }
        [Name("Flare")] public static extern double Flare { get; }
        [Name("GasCanister")] public static extern double GasCanister { get; }
        [Name("GasTank")] public static extern double GasTank { get; }
        [Name("Grenade")] public static extern double Grenade { get; }
        [Name("GrenadeLauncher")] public static extern double GrenadeLauncher { get; }
        [Name("HiOctane")] public static extern double HiOctane { get; }
        [Name("Molotov")] public static extern double Molotov { get; }
        [Name("PetrolPump")] public static extern double PetrolPump { get; }
        [Name("Plane")] public static extern double Plane { get; }
        [Name("PlaneRocket")] public static extern double PlaneRocket { get; }
        [Name("ProgrammableAr")] public static extern double ProgrammableAr { get; }
        [Name("Propane")] public static extern double Propane { get; }
        [Name("ProxMine")] public static extern double ProxMine { get; }
        [Name("Rocket")] public static extern double Rocket { get; }
        [Name("ShipDestroy")] public static extern double ShipDestroy { get; }
        [Name("SmokeGrenade")] public static extern double SmokeGrenade { get; }
        [Name("SmokeGrenadeLauncher")] public static extern double SmokeGrenadeLauncher { get; }
        [Name("Snowball")] public static extern double Snowball { get; }
        [Name("StickyBomb")] public static extern double StickyBomb { get; }
        [Name("Tanker")] public static extern double Tanker { get; }
        [Name("TankShell")] public static extern double TankShell { get; }
        [Name("Train")] public static extern double Train { get; }
        [Name("Truck")] public static extern double Truck { get; }
        [Name("Unknown")] public static extern dynamic Unknown { get; }
        [Name("ValkyrieCannon")] public static extern double ValkyrieCannon { get; }
        [Name("VehicleBullet")] public static extern double VehicleBullet { get; }
    }

    [External, Name("Program.RuntimeApi.File")]
    public static class File
    {
        [Name("exists")] public static extern bool Exists(string @filename);
        [Name("read")] public static extern dynamic Read(string @filename, string @encoding);
        [Name("read")] public static extern string Read(string @filename);
    }

    [External, Name("Program.RuntimeApi.FileEncoding")]
    public static class FileEncoding
    {
        [Name("Binary")] public static extern string Binary { get; }
        [Name("Utf16")] public static extern string Utf16 { get; }
        [Name("Utf8")] public static extern string Utf8 { get; }
    }

    [External, Name("Program.RuntimeApi.KeyCode")]
    public static class KeyCode
    {
        public const double Char45 = 189;
        public const double Char44 = 188;
        public const double Char59 = 186;
        public const double Char46 = 190;
        public const double Char39 = 222;
        public const double Char91 = 219;
        public const double Char93 = 221;
        public const double Char47 = 191;
        public const double Char92 = 220;
        public const double Char96 = 192;
        public const double Char61 = 187;
        public const double Char126 = 192;
        public const string Value1 = "MouseLeft";
        public const string Value100 = "Numpad4";
        public const string Value101 = "Numpad5";
        public const string Value102 = "Numpad6";
        public const string Value103 = "Numpad7";
        public const string Value104 = "Numpad8";
        public const string Value105 = "Numpad9";
        public const string Value106 = "KpMultiply";
        public const string Value107 = "KpAdd";
        public const string Value109 = "KpSubtract";
        public const string Value110 = "KpDecimal";
        public const string Value111 = "KpDivide";
        public const string Value112 = "F1";
        public const string Value113 = "F2";
        public const string Value114 = "F3";
        public const string Value115 = "F4";
        public const string Value116 = "F5";
        public const string Value117 = "F6";
        public const string Value118 = "F7";
        public const string Value119 = "F8";
        public const string Value12 = "Clear";
        public const string Value120 = "F9";
        public const string Value121 = "F10";
        public const string Value122 = "F11";
        public const string Value123 = "F12";
        public const string Value124 = "F13";
        public const string Value125 = "F14";
        public const string Value126 = "F15";
        public const string Value127 = "F16";
        public const string Value128 = "F17";
        public const string Value129 = "F18";
        public const string Value13 = "Return";
        public const string Value130 = "F19";
        public const string Value131 = "F20";
        public const string Value16 = "Shift";
        public const string Value17 = "Ctrl";
        public const string Value18 = "Alt";
        public const string Value186 = ";";
        public const string Value187 = "=";
        public const string Value188 = ",";
        public const string Value189 = "-";
        public const string Value190 = ".";
        public const string Value191 = "/";
        public const string Value192 = "~";
        public const string Value2 = "MouseRight";
        public const string Value20 = "CapsLock";
        public const string Value219 = "[";
        public const string Value220 = "\\";
        public const string Value221 = "]";
        public const string Value222 = "'";
        public const string Value27 = "Escape";
        public const string Value32 = "Space";
        public const string Value33 = "PageUp";
        public const string Value34 = "PageDown";
        public const string Value35 = "End";
        public const string Value36 = "Home";
        public const string Value37 = "Left";
        public const string Value38 = "Up";
        public const string Value39 = "Right";
        public const string Value4 = "MouseMiddle";
        public const string Value40 = "Down";
        public const string Value45 = "Insert";
        public const string Value46 = "Delete";
        public const string Value48 = "Key0";
        public const string Value49 = "Key1";
        public const string Value50 = "Key2";
        public const string Value51 = "Key3";
        public const string Value52 = "Key4";
        public const string Value53 = "Key5";
        public const string Value54 = "Key6";
        public const string Value55 = "Key7";
        public const string Value56 = "Key8";
        public const string Value57 = "Key9";
        public const string Value65 = "A";
        public const string Value66 = "B";
        public const string Value67 = "C";
        public const string Value68 = "D";
        public const string Value69 = "E";
        public const string Value70 = "F";
        public const string Value71 = "G";
        public const string Value72 = "H";
        public const string Value73 = "I";
        public const string Value74 = "J";
        public const string Value75 = "K";
        public const string Value76 = "L";
        public const string Value77 = "M";
        public const string Value78 = "N";
        public const string Value79 = "O";
        public const string Value8 = "Backspace";
        public const string Value80 = "P";
        public const string Value81 = "Q";
        public const string Value82 = "R";
        public const string Value83 = "S";
        public const string Value84 = "T";
        public const string Value85 = "U";
        public const string Value86 = "V";
        public const string Value87 = "W";
        public const string Value88 = "X";
        public const string Value89 = "Y";
        public const string Value9 = "Tab";
        public const string Value90 = "Z";
        public const string Value96 = "Numpad0";
        public const string Value97 = "Numpad1";
        public const string Value98 = "Numpad2";
        public const string Value99 = "Numpad3";
        [Name("A")] public static extern double A { get; }
        [Name("Alt")] public static extern double Alt { get; }
        [Name("B")] public static extern double B { get; }
        [Name("Backspace")] public static extern double Backspace { get; }
        [Name("C")] public static extern double C { get; }
        [Name("CapsLock")] public static extern double CapsLock { get; }
        [Name("Clear")] public static extern double Clear { get; }
        [Name("Ctrl")] public static extern double Ctrl { get; }
        [Name("D")] public static extern double D { get; }
        [Name("Delete")] public static extern double Delete { get; }
        [Name("Down")] public static extern double Down { get; }
        [Name("E")] public static extern double E { get; }
        [Name("End")] public static extern double End { get; }
        [Name("Enter")] public static extern double Enter { get; }
        [Name("Escape")] public static extern double Escape { get; }
        [Name("F")] public static extern double F { get; }
        [Name("F1")] public static extern double F1 { get; }
        [Name("F10")] public static extern double F10 { get; }
        [Name("F11")] public static extern double F11 { get; }
        [Name("F12")] public static extern double F12 { get; }
        [Name("F13")] public static extern double F13 { get; }
        [Name("F14")] public static extern double F14 { get; }
        [Name("F15")] public static extern double F15 { get; }
        [Name("F16")] public static extern double F16 { get; }
        [Name("F17")] public static extern double F17 { get; }
        [Name("F18")] public static extern double F18 { get; }
        [Name("F19")] public static extern double F19 { get; }
        [Name("F2")] public static extern double F2 { get; }
        [Name("F20")] public static extern double F20 { get; }
        [Name("F3")] public static extern double F3 { get; }
        [Name("F4")] public static extern double F4 { get; }
        [Name("F5")] public static extern double F5 { get; }
        [Name("F6")] public static extern double F6 { get; }
        [Name("F7")] public static extern double F7 { get; }
        [Name("F8")] public static extern double F8 { get; }
        [Name("F9")] public static extern double F9 { get; }
        [Name("G")] public static extern double G { get; }
        [Name("H")] public static extern double H { get; }
        [Name("Home")] public static extern double Home { get; }
        [Name("I")] public static extern double I { get; }
        [Name("Insert")] public static extern double Insert { get; }
        [Name("J")] public static extern double J { get; }
        [Name("K")] public static extern double K { get; }
        [Name("Key0")] public static extern double Key0 { get; }
        [Name("Key1")] public static extern double Key1 { get; }
        [Name("Key2")] public static extern double Key2 { get; }
        [Name("Key3")] public static extern double Key3 { get; }
        [Name("Key4")] public static extern double Key4 { get; }
        [Name("Key5")] public static extern double Key5 { get; }
        [Name("Key6")] public static extern double Key6 { get; }
        [Name("Key7")] public static extern double Key7 { get; }
        [Name("Key8")] public static extern double Key8 { get; }
        [Name("Key9")] public static extern double Key9 { get; }
        [Name("KpAdd")] public static extern double KpAdd { get; }
        [Name("KpDecimal")] public static extern double KpDecimal { get; }
        [Name("KpDivide")] public static extern double KpDivide { get; }
        [Name("KpMultiply")] public static extern double KpMultiply { get; }
        [Name("KpSubtract")] public static extern double KpSubtract { get; }
        [Name("L")] public static extern double L { get; }
        [Name("Left")] public static extern double Left { get; }
        [Name("M")] public static extern double M { get; }
        [Name("MouseLeft")] public static extern double MouseLeft { get; }
        [Name("MouseMiddle")] public static extern double MouseMiddle { get; }
        [Name("MouseRight")] public static extern double MouseRight { get; }
        [Name("N")] public static extern double N { get; }
        [Name("Numpad0")] public static extern double Numpad0 { get; }
        [Name("Numpad1")] public static extern double Numpad1 { get; }
        [Name("Numpad2")] public static extern double Numpad2 { get; }
        [Name("Numpad3")] public static extern double Numpad3 { get; }
        [Name("Numpad4")] public static extern double Numpad4 { get; }
        [Name("Numpad5")] public static extern double Numpad5 { get; }
        [Name("Numpad6")] public static extern double Numpad6 { get; }
        [Name("Numpad7")] public static extern double Numpad7 { get; }
        [Name("Numpad8")] public static extern double Numpad8 { get; }
        [Name("Numpad9")] public static extern double Numpad9 { get; }
        [Name("O")] public static extern double O { get; }
        [Name("P")] public static extern double P { get; }
        [Name("PageDown")] public static extern double PageDown { get; }
        [Name("PageUp")] public static extern double PageUp { get; }
        [Name("Q")] public static extern double Q { get; }
        [Name("R")] public static extern double R { get; }
        [Name("Return")] public static extern double Return { get; }
        [Name("Right")] public static extern double Right { get; }
        [Name("S")] public static extern double S { get; }
        [Name("Shift")] public static extern double Shift { get; }
        [Name("Space")] public static extern double Space { get; }
        [Name("T")] public static extern double T { get; }
        [Name("Tab")] public static extern double Tab { get; }
        [Name("U")] public static extern double U { get; }
        [Name("Up")] public static extern double Up { get; }
        [Name("V")] public static extern double V { get; }
        [Name("W")] public static extern double W { get; }
        [Name("X")] public static extern double X { get; }
        [Name("Y")] public static extern double Y { get; }
        [Name("Z")] public static extern double Z { get; }
    }

    [External, Name("Program.RuntimeApi.MarkerType")]
    public static class MarkerType
    {
        [Name("MarkerArrow")] public static extern double MarkerArrow { get; }
        [Name("MarkerArrowFlat")] public static extern double MarkerArrowFlat { get; }
        [Name("MarkerBeast")] public static extern double MarkerBeast { get; }
        [Name("MarkerBikeLogo1")] public static extern double MarkerBikeLogo1 { get; }
        [Name("MarkerBikeLogo2")] public static extern double MarkerBikeLogo2 { get; }
        [Name("MarkerBoxes")] public static extern double MarkerBoxes { get; }
        [Name("MarkerChevron1")] public static extern double MarkerChevron1 { get; }
        [Name("MarkerChevron2")] public static extern double MarkerChevron2 { get; }
        [Name("MarkerChevron3")] public static extern double MarkerChevron3 { get; }
        [Name("MarkerCone")] public static extern double MarkerCone { get; }
        [Name("MarkerCylinder")] public static extern double MarkerCylinder { get; }
        [Name("MarkerFlag")] public static extern double MarkerFlag { get; }
        [Name("MarkerHalo")] public static extern double MarkerHalo { get; }
        [Name("MarkerHaloPoint")] public static extern double MarkerHaloPoint { get; }
        [Name("MarkerHaloRotate")] public static extern double MarkerHaloRotate { get; }
        [Name("MarkerLap")] public static extern double MarkerLap { get; }
        [Name("MarkerLines")] public static extern double MarkerLines { get; }
        [Name("MarkerMoney")] public static extern double MarkerMoney { get; }
        [Name("MarkerNum0")] public static extern double MarkerNum0 { get; }
        [Name("MarkerNum1")] public static extern double MarkerNum1 { get; }
        [Name("MarkerNum2")] public static extern double MarkerNum2 { get; }
        [Name("MarkerNum3")] public static extern double MarkerNum3 { get; }
        [Name("MarkerNum4")] public static extern double MarkerNum4 { get; }
        [Name("MarkerNum5")] public static extern double MarkerNum5 { get; }
        [Name("MarkerNum6")] public static extern double MarkerNum6 { get; }
        [Name("MarkerNum7")] public static extern double MarkerNum7 { get; }
        [Name("MarkerNum8")] public static extern double MarkerNum8 { get; }
        [Name("MarkerNum9")] public static extern double MarkerNum9 { get; }
        [Name("MarkerPitLane")] public static extern double MarkerPitLane { get; }
        [Name("MarkerPlane")] public static extern double MarkerPlane { get; }
        [Name("MarkerQuestionMark")] public static extern double MarkerQuestionMark { get; }
        [Name("MarkerRing")] public static extern double MarkerRing { get; }
        [Name("MarkerRingFlag")] public static extern double MarkerRingFlag { get; }
        [Name("MarkerRingFlat")] public static extern double MarkerRingFlat { get; }
        [Name("MarkerSphere")] public static extern double MarkerSphere { get; }
        [Name("MarkerTransformBike")] public static extern double MarkerTransformBike { get; }
        [Name("MarkerTransformBoat")] public static extern double MarkerTransformBoat { get; }
        [Name("MarkerTransformCar")] public static extern double MarkerTransformCar { get; }
        [Name("MarkerTransformHelicopter")] public static extern double MarkerTransformHelicopter { get; }
        [Name("MarkerTransformParachute")] public static extern double MarkerTransformParachute { get; }
        [Name("MarkerTransformPlane")] public static extern double MarkerTransformPlane { get; }
        [Name("MarkerTransformPushBike")] public static extern double MarkerTransformPushBike { get; }
        [Name("MarkerTransformThruster")] public static extern double MarkerTransformThruster { get; }
        [Name("MarkerTransformTruck")] public static extern double MarkerTransformTruck { get; }
        [Name("MarkerWarp")] public static extern double MarkerWarp { get; }
    }

    [External, Name("Program.RuntimeApi.ModelType")]
    public static class ModelType
    {
        public const string Value0 = "Invalid";
        public const string Value1 = "Ped";
        public const string Value10 = "Blimp";
        public const string Value11 = "Autogyro";
        public const string Value12 = "Bike";
        public const string Value13 = "Bmx";
        public const string Value14 = "Boat";
        public const string Value15 = "Train";
        public const string Value16 = "Submarine";
        public const string Value17 = "Object";
        public const string Value2 = "Automobile";
        public const string Value3 = "Plane";
        public const string Value4 = "Trailer";
        public const string Value5 = "QuadBike";
        public const string Value6 = "SubmarineCar";
        public const string Value7 = "AmphibiousAutomobile";
        public const string Value8 = "AmphibiousQuadBike";
        public const string Value9 = "Heli";
        [Name("AmphibiousAutomobile")] public static extern double AmphibiousAutomobile { get; }
        [Name("AmphibiousQuadBike")] public static extern double AmphibiousQuadBike { get; }
        [Name("Autogyro")] public static extern double Autogyro { get; }
        [Name("Automobile")] public static extern double Automobile { get; }
        [Name("Bike")] public static extern double Bike { get; }
        [Name("Blimp")] public static extern double Blimp { get; }
        [Name("Bmx")] public static extern double Bmx { get; }
        [Name("Boat")] public static extern double Boat { get; }
        [Name("Heli")] public static extern double Heli { get; }
        [Name("Invalid")] public static extern double Invalid { get; }
        [Name("Object")] public static extern double GameObject { get; }
        [Name("Ped")] public static extern double Ped { get; }
        [Name("Plane")] public static extern double Plane { get; }
        [Name("QuadBike")] public static extern double QuadBike { get; }
        [Name("Submarine")] public static extern double Submarine { get; }
        [Name("SubmarineCar")] public static extern double SubmarineCar { get; }
        [Name("Trailer")] public static extern double Trailer { get; }
        [Name("Train")] public static extern double Train { get; }
    }

    [External, Name("Program.RuntimeApi.NumberPlateStyle")]
    public static class NumberPlateStyle
    {
        public const string Value0 = "BlueWhite";
        public const string Value1 = "YellowBlack";
        public const string Value2 = "YellowBlue";
        public const string Value3 = "BlueWhite2";
        public const string Value4 = "BlueWhite3";
        public const string Value5 = "Yankton";
        [Name("BlueWhite")] public static extern double BlueWhite { get; }
        [Name("BlueWhite2")] public static extern double BlueWhite2 { get; }
        [Name("BlueWhite3")] public static extern double BlueWhite3 { get; }
        [Name("Yankton")] public static extern double Yankton { get; }
        [Name("YellowBlack")] public static extern double YellowBlack { get; }
        [Name("YellowBlue")] public static extern double YellowBlue { get; }
    }

    [External, Name("Program.RuntimeApi.PedConfigFlag")]
    public static class PedConfigFlag
    {
        public const string Value100 = "IsDrunk";
        public const string Value101 = "ForcedAim";
        public const string Value104 = "IsNotRagdollAndNotPlayingAnim";
        public const string Value105 = "ForceReload";
        public const string Value106 = "DontActivateRagdollFromVehicleImpact";
        public const string Value107 = "DontActivateRagdollFromBulletImpact";
        public const string Value108 = "DontActivateRagdollFromExplosions";
        public const string Value109 = "DontActivateRagdollFromFire";
        public const string Value110 = "DontActivateRagdollFromElectrocution";
        public const string Value113 = "KeepWeaponHolsteredUnlessFired";
        public const string Value116 = "GetOutBurningVehicle";
        public const string Value117 = "BumpedByPlayer";
        public const string Value118 = "RunFromFiresAndExplosions";
        public const string Value119 = "TreatAsPlayerDuringTargeting";
        public const string Value120 = "IsHandCuffed";
        public const string Value121 = "IsAnkleCuffed";
        public const string Value122 = "DisableMelee";
        public const string Value123 = "DisableUnarmedDrivebys";
        public const string Value124 = "JustGetsPulledOutWhenElectrocuted";
        public const string Value125 = "NmMessage466";
        public const string Value126 = "WillNotHotwireLawEnforcementVehicle";
        public const string Value127 = "WillCommandeerRatherThanJack";
        public const string Value128 = "CanBeAgitated";
        public const string Value129 = "ForcePedToFaceLeftInCover";
        public const string Value13 = "NeverLeavesGroup";
        public const string Value130 = "ForcePedToFaceRightInCover";
        public const string Value131 = "BlockPedFromTurningInCover";
        public const string Value132 = "KeepRelationshipGroupAfterCleanUp";
        public const string Value133 = "ForcePedToBeDragged";
        public const string Value134 = "PreventPedFromReactingToBeingJacked";
        public const string Value135 = "IsScuba";
        public const string Value136 = "WillArrestRatherThanJack";
        public const string Value137 = "RemoveDeadExtraFarAway";
        public const string Value138 = "RidingTrain";
        public const string Value139 = "ArrestResult";
        public const string Value140 = "CanAttackFriendly";
        public const string Value141 = "WillJackAnyPlayer";
        public const string Value144 = "WillJackWantedPlayersRatherThanStealCar";
        public const string Value145 = "ShootingAnimFlag";
        public const string Value146 = "DisableLadderClimbing";
        public const string Value147 = "StairsDetected";
        public const string Value148 = "SlopeDetected";
        public const string Value150 = "CowerInsteadOfFlee";
        public const string Value151 = "CanActivateRagdollWhenVehicleUpsideDown";
        public const string Value152 = "AlwaysRespondToCriesForHelp";
        public const string Value153 = "DisableBloodPoolCreation";
        public const string Value154 = "ShouldFixIfNoCollision";
        public const string Value155 = "CanPerformArrest";
        public const string Value156 = "CanPerformUncuff";
        public const string Value157 = "CanBeArrested";
        public const string Value159 = "PlayerPreferFrontSeatMP";
        public const string Value166 = "IsInjured";
        public const string Value167 = "DontEnterVehiclesInPlayersGroup";
        public const string Value169 = "PreventAllMeleeTaunts";
        public const string Value17 = "BlockNonTemporaryEvents";
        public const string Value170 = "IsInjured2";
        public const string Value171 = "AlwaysSeeApproachingVehicles";
        public const string Value172 = "CanDiveAwayFromApproachingVehicles";
        public const string Value173 = "AllowPlayerToInterruptVehicleEntryExit";
        public const string Value174 = "OnlyAttackLawIfPlayerIsWanted";
        public const string Value177 = "PedsJackingMeDontGetIn";
        public const string Value179 = "PedIgnoresAnimInterruptEvents";
        public const string Value18 = "CanPunch";
        public const string Value180 = "IsInCustody";
        public const string Value181 = "ForceStandardBumpReactionThresholds";
        public const string Value182 = "LawWillOnlyAttackIfPlayerIsWanted";
        public const string Value183 = "IsAgitated";
        public const string Value184 = "PreventAutoShuffleToDriversSeat";
        public const string Value185 = "UseKinematicModeWhenStationary";
        public const string Value186 = "EnableWeaponBlocking";
        public const string Value187 = "HasHurtStarted";
        public const string Value188 = "DisableHurt";
        public const string Value189 = "PlayerIsWeird";
        public const string Value193 = "DoNothingWhenOnFootByDefault";
        public const string Value194 = "UsingScenario";
        public const string Value195 = "VisibleOnScreen";
        public const string Value199 = "DontActivateRagdollOnVehicleCollisionWhenDead";
        public const string Value2 = "NoCriticalHits";
        public const string Value200 = "HasBeenInArmedCombat";
        public const string Value202 = "AvoidanceIgnoreAll";
        public const string Value203 = "AvoidanceIgnoredByAll";
        public const string Value204 = "AvoidanceIgnoreGroup1";
        public const string Value205 = "AvoidanceMemberOfGroup1";
        public const string Value206 = "ForcedToUseSpecificGroupSeatIndex";
        public const string Value208 = "DisableExplosionReactions";
        public const string Value209 = "DodgedPlayer";
        public const string Value210 = "WaitingForPlayerControlInterrupt";
        public const string Value211 = "ForcedToStayInCover";
        public const string Value212 = "GeneratesSoundEvents";
        public const string Value213 = "ListensToSoundEvents";
        public const string Value214 = "AllowToBeTargetedInAVehicle";
        public const string Value215 = "WaitForDirectEntryPointToBeFreeWhenExiting";
        public const string Value216 = "OnlyRequireOnePressToExitVehicle";
        public const string Value217 = "ForceExitToSkyDive";
        public const string Value220 = "DontEnterLeadersVehicle";
        public const string Value221 = "DisableExitToSkyDive";
        public const string Value223 = "Shrink";
        public const string Value224 = "MeleeCombat";
        public const string Value225 = "DisablePotentialToBeWalkedIntoResponse";
        public const string Value226 = "DisablePedAvoidance";
        public const string Value227 = "ForceRagdollUponDeath";
        public const string Value229 = "DisablePanicInVehicle";
        public const string Value230 = "AllowedToDetachTrailer";
        public const string Value236 = "IsHoldingProp";
        public const string Value237 = "BlocksPathingWhenDead";
        public const string Value24 = "IgnoreSeenMelee";
        public const string Value240 = "ForceSkinCharacterCloth";
        public const string Value241 = "DisableStoppingVehicleEngine";
        public const string Value242 = "PhoneDisableTextingAnimations";
        public const string Value243 = "PhoneDisableTalkingAnimations";
        public const string Value244 = "PhoneDisableCameraAnimations";
        public const string Value245 = "DisableBlindFiringInShotReactions";
        public const string Value246 = "AllowNearbyCoverUsage";
        public const string Value248 = "CanPlayInCarIdles";
        public const string Value249 = "CanAttackNonWantedPlayerAsLaw";
        public const string Value250 = "WillTakeDamageWhenVehicleCrashes";
        public const string Value251 = "AICanDrivePlayerAsRearPassenger";
        public const string Value252 = "PlayerCanJackFriendlyPlayers";
        public const string Value253 = "IsOnStairs";
        public const string Value255 = "AIDriverAllowFriendlyPassengerSeatEntry";
        public const string Value257 = "AllowMissionPedToUseInjuredMovement";
        public const string Value261 = "PreventUsingLowerPrioritySeats";
        public const string Value264 = "DisableClosingVehicleDoor";
        public const string Value268 = "TeleportToLeaderVehicle";
        public const string Value269 = "AvoidanceIgnoreWeirdPedBuffer";
        public const string Value270 = "OnStairSlope";
        public const string Value272 = "DontBlipCop";
        public const string Value273 = "ClimbedShiftedFence";
        public const string Value275 = "KillWhenTrapped";
        public const string Value276 = "EdgeDetected";
        public const string Value279 = "AvoidTearGas";
        public const string Value281 = "NoWrithe";
        public const string Value282 = "OnlyUseForcedSeatWhenEnteringHeliInGroup";
        public const string Value285 = "DisableWeirdPedEvents";
        public const string Value286 = "ShouldChargeNow";
        public const string Value287 = "RagdollingOnBoat";
        public const string Value288 = "HasBrandishedWeapon";
        public const string Value29 = "GetOutUndriveableVehicle";
        public const string Value292 = "FreezePosition";
        public const string Value294 = "DisableShockingEvents";
        public const string Value296 = "NeverReactToPedOnRoof";
        public const string Value299 = "DisableShockingDrivingOnPavementEvents";
        public const string Value3 = "DrownsInWater";
        public const string Value301 = "DisablePedConstraints";
        public const string Value302 = "ForceInitialPeekInCover";
        public const string Value305 = "DisableJumpingFromVehiclesAfterLeader";
        public const string Value310 = "IsInCluster";
        public const string Value311 = "ShoutToGroupOnPlayerMelee";
        public const string Value312 = "IgnoredByAutoOpenDoors";
        public const string Value314 = "NoPedMelee";
        public const string Value315 = "CheckLoSForSoundEvents";
        public const string Value317 = "CanSayFollowedByPlayerAudio";
        public const string Value318 = "ActivateRagdollFromMinorPlayerContact";
        public const string Value32 = "CanFlyThruWindscreen";
        public const string Value320 = "ForcePoseCharacterCloth";
        public const string Value321 = "HasClothCollisionBounds";
        public const string Value322 = "HasHighHeels";
        public const string Value324 = "DontBehaveLikeLaw";
        public const string Value326 = "DisablePoliceInvestigatingBody";
        public const string Value327 = "DisableWritheShootFromGround";
        public const string Value328 = "LowerPriorityOfWarpSeats";
        public const string Value329 = "DisableTalkTo";
        public const string Value33 = "DiesWhenRagdoll";
        public const string Value330 = "DontBlip";
        public const string Value331 = "IsSwitchingWeapon";
        public const string Value332 = "IgnoreLegIkRestrictions";
        public const string Value339 = "AllowTaskDoNothingTimeslicing";
        public const string Value34 = "HasHelmet";
        public const string Value342 = "NotAllowedToJackAnyPlayers";
        public const string Value345 = "AlwaysLeaveTrainUponArrival";
        public const string Value347 = "OnlyWritheFromWeaponDamage";
        public const string Value348 = "UseSloMoBloodVfx";
        public const string Value349 = "EquipJetpack";
        public const string Value35 = "PutOnMotorcycleHelmet";
        public const string Value350 = "PreventDraggedOutOfCarThreatResponse";
        public const string Value356 = "ForceDeepSurfaceCheck";
        public const string Value357 = "DisableDeepSurfaceAnims";
        public const string Value358 = "DontBlipNotSynced";
        public const string Value359 = "IsDuckingInVehicle";
        public const string Value36 = "DontTakeOffHelmet";
        public const string Value360 = "PreventAutoShuffleToTurretSeat";
        public const string Value361 = "DisableEventInteriorStatusCheck";
        public const string Value362 = "HasReserveParachute";
        public const string Value363 = "UseReserveParachute";
        public const string Value364 = "TreatDislikeAsHateWhenInCombat";
        public const string Value365 = "OnlyUpdateTargetWantedIfSeen";
        public const string Value366 = "AllowAutoShuffleToDriversSeat";
        public const string Value372 = "PreventReactingToSilencedCloneBullets";
        public const string Value373 = "DisableInjuredCryForHelpEvents";
        public const string Value374 = "NeverLeaveTrain";
        public const string Value375 = "DontDropJetpackOnDeath";
        public const string Value380 = "DisableAutoEquipHelmetsInBikes";
        public const string Value388 = "IsClimbingLadder";
        public const string Value389 = "HasBareFeet";
        public const string Value39 = "DisableEvasiveDives";
        public const string Value391 = "GoOnWithoutVehicleIfItIsUnableToGetBackToRoad";
        public const string Value392 = "BlockDroppingHealthSnacksOnDeath";
        public const string Value394 = "ForceThreatResponseToNonFriendToFriendMeleeActions";
        public const string Value395 = "DontRespondToRandomPedsDamage";
        public const string Value396 = "AllowContinuousThreatResponseWantedLevelUpdates";
        public const string Value397 = "KeepTargetLossResponseOnCleanup";
        public const string Value398 = "PlayersDontDragMeOutOfCar";
        public const string Value399 = "BroadcastRepondedToThreatWhenGoingToPointShooting";
        public const string Value4 = "DisableReticuleFixedLockon";
        public const string Value400 = "IgnorePedTypeForIsFriendlyWith";
        public const string Value401 = "TreatNonFriendlyAsHateWhenInCombat";
        public const string Value402 = "DontLeaveVehicleIfLeaderNotInVehicle";
        public const string Value404 = "AllowMeleeReactionIfMeleeProofIsOn";
        public const string Value407 = "UseNormalExplosionDamageWhenBlownUpInVehicle";
        public const string Value408 = "DisableHomingMissileLockForVehiclePedInside";
        public const string Value409 = "DisableTakeOffScubaGear";
        public const string Value410 = "Alpha";
        public const string Value411 = "LawPedsCanFleeFromNonWantedPlayer";
        public const string Value412 = "ForceBlipSecurityPedsIfPlayerIsWanted";
        public const string Value413 = "IsHolsteringWeapon";
        public const string Value414 = "UseGoToPointForScenarioNavigation";
        public const string Value415 = "DontClearLocalPassengersWantedLevel";
        public const string Value416 = "BlockAutoSwapOnWeaponPickups";
        public const string Value417 = "ThisPedIsATargetPriorityForAI";
        public const string Value418 = "IsSwitchingHelmetVisor";
        public const string Value419 = "ForceHelmetVisorSwitch";
        public const string Value42 = "DontInfluenceWantedLevel";
        public const string Value421 = "FlamingFootprints";
        public const string Value422 = "DisableVehicleCombat";
        public const string Value423 = "DisablePropKnockOff";
        public const string Value424 = "FallsLikeAircraft";
        public const string Value426 = "UseLockpickVehicleEntryAnimations";
        public const string Value427 = "IgnoreInteriorCheckForSprinting";
        public const string Value428 = "SwatHeliSpawnWithinLastSpottedLocation";
        public const string Value429 = "DisableStartingVehicleEngine";
        public const string Value43 = "DisablePlayerLockon";
        public const string Value430 = "IgnoreBeingOnFire";
        public const string Value431 = "DisableTurretOrRearSeatPreference";
        public const string Value432 = "DisableWantedHelicopterSpawning";
        public const string Value433 = "UseTargetPerceptionForCreatingAimedAtEvents";
        public const string Value434 = "DisableHomingMissileLockon";
        public const string Value435 = "ForceIgnoreMaxMeleeActiveSupportCombatants";
        public const string Value436 = "StayInDefensiveAreaWhenInVehicle";
        public const string Value437 = "DontShoutTargetPosition";
        public const string Value438 = "DisableHelmetArmor";
        public const string Value44 = "DisableLockonToRandomPeds";
        public const string Value441 = "PreventVehExitDueToInvalidWeapon";
        public const string Value442 = "IgnoreNetSessionFriendlyFireCheckForAllowDamage";
        public const string Value443 = "DontLeaveCombatIfTargetPlayerIsAttackedByPolice";
        public const string Value444 = "CheckLockedBeforeWarp";
        public const string Value445 = "DontShuffleInVehicleToMakeRoom";
        public const string Value446 = "GiveWeaponOnGetup";
        public const string Value447 = "DontHitVehicleWithProjectiles";
        public const string Value448 = "DisableForcedEntryForOpenVehiclesFromTryLockedDoor";
        public const string Value449 = "FiresDummyRockets";
        public const string Value45 = "AllowLockonToFriendlyPlayers";
        public const string Value450 = "IsArresting";
        public const string Value451 = "IsDecoyPed";
        public const string Value452 = "HasEstablishedDecoy";
        public const string Value453 = "BlockDispatchedHelicoptersFromLanding";
        public const string Value454 = "DontCryForHelpOnStun";
        public const string Value456 = "CanBeIncapacitated";
        public const string Value457 = "MutableForcedAim";
        public const string Value458 = "DontChangeTargetFromMelee";
        public const string Value47 = "BeingDeleted";
        public const string Value48 = "BlockWeaponSwitching";
        public const string Value52 = "NoCollision";
        public const string Value58 = "IsShooting";
        public const string Value59 = "WasShooting";
        public const string Value60 = "IsOnGround";
        public const string Value61 = "WasOnGround";
        public const string Value62 = "InVehicle";
        public const string Value63 = "OnMount";
        public const string Value64 = "AttachedToVehicle";
        public const string Value65 = "IsSwimming";
        public const string Value66 = "WasSwimming";
        public const string Value67 = "IsSkiing";
        public const string Value68 = "IsSitting";
        public const string Value69 = "KilledByStealth";
        public const string Value7 = "UpperBodyDamageAnimsOnly";
        public const string Value70 = "KilledByTakedown";
        public const string Value71 = "Knockedout";
        public const string Value72 = "IsSniperScopeActive";
        public const string Value73 = "SuperDead";
        public const string Value75 = "UsingCoverPoint";
        public const string Value76 = "IsInTheAir";
        public const string Value78 = "IsAimingGun";
        public const string Value93 = "ForcePedLoadCover";
        public const string Value97 = "VaultFromCover";
        [Name("ActivateRagdollFromMinorPlayerContact")] public static extern double ActivateRagdollFromMinorPlayerContact { get; }
        [Name("AICanDrivePlayerAsRearPassenger")] public static extern double AICanDrivePlayerAsRearPassenger { get; }
        [Name("AIDriverAllowFriendlyPassengerSeatEntry")] public static extern double AIDriverAllowFriendlyPassengerSeatEntry { get; }
        [Name("AllowAutoShuffleToDriversSeat")] public static extern double AllowAutoShuffleToDriversSeat { get; }
        [Name("AllowContinuousThreatResponseWantedLevelUpdates")] public static extern double AllowContinuousThreatResponseWantedLevelUpdates { get; }
        [Name("AllowedToDetachTrailer")] public static extern double AllowedToDetachTrailer { get; }
        [Name("AllowLockonToFriendlyPlayers")] public static extern double AllowLockonToFriendlyPlayers { get; }
        [Name("AllowMeleeReactionIfMeleeProofIsOn")] public static extern double AllowMeleeReactionIfMeleeProofIsOn { get; }
        [Name("AllowMissionPedToUseInjuredMovement")] public static extern double AllowMissionPedToUseInjuredMovement { get; }
        [Name("AllowNearbyCoverUsage")] public static extern double AllowNearbyCoverUsage { get; }
        [Name("AllowPlayerToInterruptVehicleEntryExit")] public static extern double AllowPlayerToInterruptVehicleEntryExit { get; }
        [Name("AllowTaskDoNothingTimeslicing")] public static extern double AllowTaskDoNothingTimeslicing { get; }
        [Name("AllowToBeTargetedInAVehicle")] public static extern double AllowToBeTargetedInAVehicle { get; }
        [Name("Alpha")] public static extern double Alpha { get; }
        [Name("AlwaysLeaveTrainUponArrival")] public static extern double AlwaysLeaveTrainUponArrival { get; }
        [Name("AlwaysRespondToCriesForHelp")] public static extern double AlwaysRespondToCriesForHelp { get; }
        [Name("AlwaysSeeApproachingVehicles")] public static extern double AlwaysSeeApproachingVehicles { get; }
        [Name("ArrestResult")] public static extern double ArrestResult { get; }
        [Name("AttachedToVehicle")] public static extern double AttachedToVehicle { get; }
        [Name("AvoidanceIgnoreAll")] public static extern double AvoidanceIgnoreAll { get; }
        [Name("AvoidanceIgnoredByAll")] public static extern double AvoidanceIgnoredByAll { get; }
        [Name("AvoidanceIgnoreGroup1")] public static extern double AvoidanceIgnoreGroup1 { get; }
        [Name("AvoidanceIgnoreWeirdPedBuffer")] public static extern double AvoidanceIgnoreWeirdPedBuffer { get; }
        [Name("AvoidanceMemberOfGroup1")] public static extern double AvoidanceMemberOfGroup1 { get; }
        [Name("AvoidTearGas")] public static extern double AvoidTearGas { get; }
        [Name("BeingDeleted")] public static extern double BeingDeleted { get; }
        [Name("BlockAutoSwapOnWeaponPickups")] public static extern double BlockAutoSwapOnWeaponPickups { get; }
        [Name("BlockDispatchedHelicoptersFromLanding")] public static extern double BlockDispatchedHelicoptersFromLanding { get; }
        [Name("BlockDroppingHealthSnacksOnDeath")] public static extern double BlockDroppingHealthSnacksOnDeath { get; }
        [Name("BlockNonTemporaryEvents")] public static extern double BlockNonTemporaryEvents { get; }
        [Name("BlockPedFromTurningInCover")] public static extern double BlockPedFromTurningInCover { get; }
        [Name("BlocksPathingWhenDead")] public static extern double BlocksPathingWhenDead { get; }
        [Name("BlockWeaponSwitching")] public static extern double BlockWeaponSwitching { get; }
        [Name("BroadcastRepondedToThreatWhenGoingToPointShooting")] public static extern double BroadcastRepondedToThreatWhenGoingToPointShooting { get; }
        [Name("BumpedByPlayer")] public static extern double BumpedByPlayer { get; }
        [Name("CanActivateRagdollWhenVehicleUpsideDown")] public static extern double CanActivateRagdollWhenVehicleUpsideDown { get; }
        [Name("CanAttackFriendly")] public static extern double CanAttackFriendly { get; }
        [Name("CanAttackNonWantedPlayerAsLaw")] public static extern double CanAttackNonWantedPlayerAsLaw { get; }
        [Name("CanBeAgitated")] public static extern double CanBeAgitated { get; }
        [Name("CanBeArrested")] public static extern double CanBeArrested { get; }
        [Name("CanBeIncapacitated")] public static extern double CanBeIncapacitated { get; }
        [Name("CanDiveAwayFromApproachingVehicles")] public static extern double CanDiveAwayFromApproachingVehicles { get; }
        [Name("CanFlyThruWindscreen")] public static extern double CanFlyThruWindscreen { get; }
        [Name("CanPerformArrest")] public static extern double CanPerformArrest { get; }
        [Name("CanPerformUncuff")] public static extern double CanPerformUncuff { get; }
        [Name("CanPlayInCarIdles")] public static extern double CanPlayInCarIdles { get; }
        [Name("CanPunch")] public static extern double CanPunch { get; }
        [Name("CanSayFollowedByPlayerAudio")] public static extern double CanSayFollowedByPlayerAudio { get; }
        [Name("CheckLockedBeforeWarp")] public static extern double CheckLockedBeforeWarp { get; }
        [Name("CheckLoSForSoundEvents")] public static extern double CheckLoSForSoundEvents { get; }
        [Name("ClimbedShiftedFence")] public static extern double ClimbedShiftedFence { get; }
        [Name("CowerInsteadOfFlee")] public static extern double CowerInsteadOfFlee { get; }
        [Name("DiesWhenRagdoll")] public static extern double DiesWhenRagdoll { get; }
        [Name("DisableAutoEquipHelmetsInBikes")] public static extern double DisableAutoEquipHelmetsInBikes { get; }
        [Name("DisableBlindFiringInShotReactions")] public static extern double DisableBlindFiringInShotReactions { get; }
        [Name("DisableBloodPoolCreation")] public static extern double DisableBloodPoolCreation { get; }
        [Name("DisableClosingVehicleDoor")] public static extern double DisableClosingVehicleDoor { get; }
        [Name("DisableDeepSurfaceAnims")] public static extern double DisableDeepSurfaceAnims { get; }
        [Name("DisableEvasiveDives")] public static extern double DisableEvasiveDives { get; }
        [Name("DisableEventInteriorStatusCheck")] public static extern double DisableEventInteriorStatusCheck { get; }
        [Name("DisableExitToSkyDive")] public static extern double DisableExitToSkyDive { get; }
        [Name("DisableExplosionReactions")] public static extern double DisableExplosionReactions { get; }
        [Name("DisableForcedEntryForOpenVehiclesFromTryLockedDoor")] public static extern double DisableForcedEntryForOpenVehiclesFromTryLockedDoor { get; }
        [Name("DisableHelmetArmor")] public static extern double DisableHelmetArmor { get; }
        [Name("DisableHomingMissileLockForVehiclePedInside")] public static extern double DisableHomingMissileLockForVehiclePedInside { get; }
        [Name("DisableHomingMissileLockon")] public static extern double DisableHomingMissileLockon { get; }
        [Name("DisableHurt")] public static extern double DisableHurt { get; }
        [Name("DisableInjuredCryForHelpEvents")] public static extern double DisableInjuredCryForHelpEvents { get; }
        [Name("DisableJumpingFromVehiclesAfterLeader")] public static extern double DisableJumpingFromVehiclesAfterLeader { get; }
        [Name("DisableLadderClimbing")] public static extern double DisableLadderClimbing { get; }
        [Name("DisableLockonToRandomPeds")] public static extern double DisableLockonToRandomPeds { get; }
        [Name("DisableMelee")] public static extern double DisableMelee { get; }
        [Name("DisablePanicInVehicle")] public static extern double DisablePanicInVehicle { get; }
        [Name("DisablePedAvoidance")] public static extern double DisablePedAvoidance { get; }
        [Name("DisablePedConstraints")] public static extern double DisablePedConstraints { get; }
        [Name("DisablePlayerLockon")] public static extern double DisablePlayerLockon { get; }
        [Name("DisablePoliceInvestigatingBody")] public static extern double DisablePoliceInvestigatingBody { get; }
        [Name("DisablePotentialToBeWalkedIntoResponse")] public static extern double DisablePotentialToBeWalkedIntoResponse { get; }
        [Name("DisablePropKnockOff")] public static extern double DisablePropKnockOff { get; }
        [Name("DisableReticuleFixedLockon")] public static extern double DisableReticuleFixedLockon { get; }
        [Name("DisableShockingDrivingOnPavementEvents")] public static extern double DisableShockingDrivingOnPavementEvents { get; }
        [Name("DisableShockingEvents")] public static extern double DisableShockingEvents { get; }
        [Name("DisableStartingVehicleEngine")] public static extern double DisableStartingVehicleEngine { get; }
        [Name("DisableStoppingVehicleEngine")] public static extern double DisableStoppingVehicleEngine { get; }
        [Name("DisableTakeOffScubaGear")] public static extern double DisableTakeOffScubaGear { get; }
        [Name("DisableTalkTo")] public static extern double DisableTalkTo { get; }
        [Name("DisableTurretOrRearSeatPreference")] public static extern double DisableTurretOrRearSeatPreference { get; }
        [Name("DisableUnarmedDrivebys")] public static extern double DisableUnarmedDrivebys { get; }
        [Name("DisableVehicleCombat")] public static extern double DisableVehicleCombat { get; }
        [Name("DisableWantedHelicopterSpawning")] public static extern double DisableWantedHelicopterSpawning { get; }
        [Name("DisableWeirdPedEvents")] public static extern double DisableWeirdPedEvents { get; }
        [Name("DisableWritheShootFromGround")] public static extern double DisableWritheShootFromGround { get; }
        [Name("DodgedPlayer")] public static extern double DodgedPlayer { get; }
        [Name("DoNothingWhenOnFootByDefault")] public static extern double DoNothingWhenOnFootByDefault { get; }
        [Name("DontActivateRagdollFromBulletImpact")] public static extern double DontActivateRagdollFromBulletImpact { get; }
        [Name("DontActivateRagdollFromElectrocution")] public static extern double DontActivateRagdollFromElectrocution { get; }
        [Name("DontActivateRagdollFromExplosions")] public static extern double DontActivateRagdollFromExplosions { get; }
        [Name("DontActivateRagdollFromFire")] public static extern double DontActivateRagdollFromFire { get; }
        [Name("DontActivateRagdollFromVehicleImpact")] public static extern double DontActivateRagdollFromVehicleImpact { get; }
        [Name("DontActivateRagdollOnVehicleCollisionWhenDead")] public static extern double DontActivateRagdollOnVehicleCollisionWhenDead { get; }
        [Name("DontBehaveLikeLaw")] public static extern double DontBehaveLikeLaw { get; }
        [Name("DontBlip")] public static extern double DontBlip { get; }
        [Name("DontBlipCop")] public static extern double DontBlipCop { get; }
        [Name("DontBlipNotSynced")] public static extern double DontBlipNotSynced { get; }
        [Name("DontChangeTargetFromMelee")] public static extern double DontChangeTargetFromMelee { get; }
        [Name("DontClearLocalPassengersWantedLevel")] public static extern double DontClearLocalPassengersWantedLevel { get; }
        [Name("DontCryForHelpOnStun")] public static extern double DontCryForHelpOnStun { get; }
        [Name("DontDropJetpackOnDeath")] public static extern double DontDropJetpackOnDeath { get; }
        [Name("DontEnterLeadersVehicle")] public static extern double DontEnterLeadersVehicle { get; }
        [Name("DontEnterVehiclesInPlayersGroup")] public static extern double DontEnterVehiclesInPlayersGroup { get; }
        [Name("DontHitVehicleWithProjectiles")] public static extern double DontHitVehicleWithProjectiles { get; }
        [Name("DontInfluenceWantedLevel")] public static extern double DontInfluenceWantedLevel { get; }
        [Name("DontLeaveCombatIfTargetPlayerIsAttackedByPolice")] public static extern double DontLeaveCombatIfTargetPlayerIsAttackedByPolice { get; }
        [Name("DontLeaveVehicleIfLeaderNotInVehicle")] public static extern double DontLeaveVehicleIfLeaderNotInVehicle { get; }
        [Name("DontRespondToRandomPedsDamage")] public static extern double DontRespondToRandomPedsDamage { get; }
        [Name("DontShoutTargetPosition")] public static extern double DontShoutTargetPosition { get; }
        [Name("DontShuffleInVehicleToMakeRoom")] public static extern double DontShuffleInVehicleToMakeRoom { get; }
        [Name("DontTakeOffHelmet")] public static extern double DontTakeOffHelmet { get; }
        [Name("DrownsInWater")] public static extern double DrownsInWater { get; }
        [Name("EdgeDetected")] public static extern double EdgeDetected { get; }
        [Name("EnableWeaponBlocking")] public static extern double EnableWeaponBlocking { get; }
        [Name("EquipJetpack")] public static extern double EquipJetpack { get; }
        [Name("FallsLikeAircraft")] public static extern double FallsLikeAircraft { get; }
        [Name("FiresDummyRockets")] public static extern double FiresDummyRockets { get; }
        [Name("FlamingFootprints")] public static extern double FlamingFootprints { get; }
        [Name("ForceBlipSecurityPedsIfPlayerIsWanted")] public static extern double ForceBlipSecurityPedsIfPlayerIsWanted { get; }
        [Name("ForcedAim")] public static extern double ForcedAim { get; }
        [Name("ForceDeepSurfaceCheck")] public static extern double ForceDeepSurfaceCheck { get; }
        [Name("ForcedToStayInCover")] public static extern double ForcedToStayInCover { get; }
        [Name("ForcedToUseSpecificGroupSeatIndex")] public static extern double ForcedToUseSpecificGroupSeatIndex { get; }
        [Name("ForceExitToSkyDive")] public static extern double ForceExitToSkyDive { get; }
        [Name("ForceHelmetVisorSwitch")] public static extern double ForceHelmetVisorSwitch { get; }
        [Name("ForceIgnoreMaxMeleeActiveSupportCombatants")] public static extern double ForceIgnoreMaxMeleeActiveSupportCombatants { get; }
        [Name("ForceInitialPeekInCover")] public static extern double ForceInitialPeekInCover { get; }
        [Name("ForcePedLoadCover")] public static extern double ForcePedLoadCover { get; }
        [Name("ForcePedToBeDragged")] public static extern double ForcePedToBeDragged { get; }
        [Name("ForcePedToFaceLeftInCover")] public static extern double ForcePedToFaceLeftInCover { get; }
        [Name("ForcePedToFaceRightInCover")] public static extern double ForcePedToFaceRightInCover { get; }
        [Name("ForcePoseCharacterCloth")] public static extern double ForcePoseCharacterCloth { get; }
        [Name("ForceRagdollUponDeath")] public static extern double ForceRagdollUponDeath { get; }
        [Name("ForceReload")] public static extern double ForceReload { get; }
        [Name("ForceSkinCharacterCloth")] public static extern double ForceSkinCharacterCloth { get; }
        [Name("ForceStandardBumpReactionThresholds")] public static extern double ForceStandardBumpReactionThresholds { get; }
        [Name("ForceThreatResponseToNonFriendToFriendMeleeActions")] public static extern double ForceThreatResponseToNonFriendToFriendMeleeActions { get; }
        [Name("FreezePosition")] public static extern double FreezePosition { get; }
        [Name("GeneratesSoundEvents")] public static extern double GeneratesSoundEvents { get; }
        [Name("GetOutBurningVehicle")] public static extern double GetOutBurningVehicle { get; }
        [Name("GetOutUndriveableVehicle")] public static extern double GetOutUndriveableVehicle { get; }
        [Name("GiveWeaponOnGetup")] public static extern double GiveWeaponOnGetup { get; }
        [Name("GoOnWithoutVehicleIfItIsUnableToGetBackToRoad")] public static extern double GoOnWithoutVehicleIfItIsUnableToGetBackToRoad { get; }
        [Name("HasBareFeet")] public static extern double HasBareFeet { get; }
        [Name("HasBeenInArmedCombat")] public static extern double HasBeenInArmedCombat { get; }
        [Name("HasBrandishedWeapon")] public static extern double HasBrandishedWeapon { get; }
        [Name("HasClothCollisionBounds")] public static extern double HasClothCollisionBounds { get; }
        [Name("HasEstablishedDecoy")] public static extern double HasEstablishedDecoy { get; }
        [Name("HasHelmet")] public static extern double HasHelmet { get; }
        [Name("HasHighHeels")] public static extern double HasHighHeels { get; }
        [Name("HasHurtStarted")] public static extern double HasHurtStarted { get; }
        [Name("HasReserveParachute")] public static extern double HasReserveParachute { get; }
        [Name("IgnoreBeingOnFire")] public static extern double IgnoreBeingOnFire { get; }
        [Name("IgnoredByAutoOpenDoors")] public static extern double IgnoredByAutoOpenDoors { get; }
        [Name("IgnoreInteriorCheckForSprinting")] public static extern double IgnoreInteriorCheckForSprinting { get; }
        [Name("IgnoreLegIkRestrictions")] public static extern double IgnoreLegIkRestrictions { get; }
        [Name("IgnoreNetSessionFriendlyFireCheckForAllowDamage")] public static extern double IgnoreNetSessionFriendlyFireCheckForAllowDamage { get; }
        [Name("IgnorePedTypeForIsFriendlyWith")] public static extern double IgnorePedTypeForIsFriendlyWith { get; }
        [Name("IgnoreSeenMelee")] public static extern double IgnoreSeenMelee { get; }
        [Name("InVehicle")] public static extern double InVehicle { get; }
        [Name("IsAgitated")] public static extern double IsAgitated { get; }
        [Name("IsAimingGun")] public static extern double IsAimingGun { get; }
        [Name("IsAnkleCuffed")] public static extern double IsAnkleCuffed { get; }
        [Name("IsArresting")] public static extern double IsArresting { get; }
        [Name("IsClimbingLadder")] public static extern double IsClimbingLadder { get; }
        [Name("IsDecoyPed")] public static extern double IsDecoyPed { get; }
        [Name("IsDrunk")] public static extern double IsDrunk { get; }
        [Name("IsDuckingInVehicle")] public static extern double IsDuckingInVehicle { get; }
        [Name("IsHandCuffed")] public static extern double IsHandCuffed { get; }
        [Name("IsHoldingProp")] public static extern double IsHoldingProp { get; }
        [Name("IsHolsteringWeapon")] public static extern double IsHolsteringWeapon { get; }
        [Name("IsInCluster")] public static extern double IsInCluster { get; }
        [Name("IsInCustody")] public static extern double IsInCustody { get; }
        [Name("IsInjured")] public static extern double IsInjured { get; }
        [Name("IsInjured2")] public static extern double IsInjured2 { get; }
        [Name("IsInTheAir")] public static extern double IsInTheAir { get; }
        [Name("IsNotRagdollAndNotPlayingAnim")] public static extern double IsNotRagdollAndNotPlayingAnim { get; }
        [Name("IsOnGround")] public static extern double IsOnGround { get; }
        [Name("IsOnStairs")] public static extern double IsOnStairs { get; }
        [Name("IsScuba")] public static extern double IsScuba { get; }
        [Name("IsShooting")] public static extern double IsShooting { get; }
        [Name("IsSitting")] public static extern double IsSitting { get; }
        [Name("IsSkiing")] public static extern double IsSkiing { get; }
        [Name("IsSniperScopeActive")] public static extern double IsSniperScopeActive { get; }
        [Name("IsSwimming")] public static extern double IsSwimming { get; }
        [Name("IsSwitchingHelmetVisor")] public static extern double IsSwitchingHelmetVisor { get; }
        [Name("IsSwitchingWeapon")] public static extern double IsSwitchingWeapon { get; }
        [Name("JustGetsPulledOutWhenElectrocuted")] public static extern double JustGetsPulledOutWhenElectrocuted { get; }
        [Name("KeepRelationshipGroupAfterCleanUp")] public static extern double KeepRelationshipGroupAfterCleanUp { get; }
        [Name("KeepTargetLossResponseOnCleanup")] public static extern double KeepTargetLossResponseOnCleanup { get; }
        [Name("KeepWeaponHolsteredUnlessFired")] public static extern double KeepWeaponHolsteredUnlessFired { get; }
        [Name("KilledByStealth")] public static extern double KilledByStealth { get; }
        [Name("KilledByTakedown")] public static extern double KilledByTakedown { get; }
        [Name("KillWhenTrapped")] public static extern double KillWhenTrapped { get; }
        [Name("Knockedout")] public static extern double Knockedout { get; }
        [Name("LawPedsCanFleeFromNonWantedPlayer")] public static extern double LawPedsCanFleeFromNonWantedPlayer { get; }
        [Name("LawWillOnlyAttackIfPlayerIsWanted")] public static extern double LawWillOnlyAttackIfPlayerIsWanted { get; }
        [Name("ListensToSoundEvents")] public static extern double ListensToSoundEvents { get; }
        [Name("LowerPriorityOfWarpSeats")] public static extern double LowerPriorityOfWarpSeats { get; }
        [Name("MeleeCombat")] public static extern double MeleeCombat { get; }
        [Name("MutableForcedAim")] public static extern double MutableForcedAim { get; }
        [Name("NeverLeavesGroup")] public static extern double NeverLeavesGroup { get; }
        [Name("NeverLeaveTrain")] public static extern double NeverLeaveTrain { get; }
        [Name("NeverReactToPedOnRoof")] public static extern double NeverReactToPedOnRoof { get; }
        [Name("NmMessage466")] public static extern double NmMessage466 { get; }
        [Name("NoCollision")] public static extern double NoCollision { get; }
        [Name("NoCriticalHits")] public static extern double NoCriticalHits { get; }
        [Name("NoPedMelee")] public static extern double NoPedMelee { get; }
        [Name("NotAllowedToJackAnyPlayers")] public static extern double NotAllowedToJackAnyPlayers { get; }
        [Name("NoWrithe")] public static extern double NoWrithe { get; }
        [Name("OnlyAttackLawIfPlayerIsWanted")] public static extern double OnlyAttackLawIfPlayerIsWanted { get; }
        [Name("OnlyRequireOnePressToExitVehicle")] public static extern double OnlyRequireOnePressToExitVehicle { get; }
        [Name("OnlyUpdateTargetWantedIfSeen")] public static extern double OnlyUpdateTargetWantedIfSeen { get; }
        [Name("OnlyUseForcedSeatWhenEnteringHeliInGroup")] public static extern double OnlyUseForcedSeatWhenEnteringHeliInGroup { get; }
        [Name("OnlyWritheFromWeaponDamage")] public static extern double OnlyWritheFromWeaponDamage { get; }
        [Name("OnMount")] public static extern double OnMount { get; }
        [Name("OnStairSlope")] public static extern double OnStairSlope { get; }
        [Name("PedIgnoresAnimInterruptEvents")] public static extern double PedIgnoresAnimInterruptEvents { get; }
        [Name("PedsJackingMeDontGetIn")] public static extern double PedsJackingMeDontGetIn { get; }
        [Name("PhoneDisableCameraAnimations")] public static extern double PhoneDisableCameraAnimations { get; }
        [Name("PhoneDisableTalkingAnimations")] public static extern double PhoneDisableTalkingAnimations { get; }
        [Name("PhoneDisableTextingAnimations")] public static extern double PhoneDisableTextingAnimations { get; }
        [Name("PlayerCanJackFriendlyPlayers")] public static extern double PlayerCanJackFriendlyPlayers { get; }
        [Name("PlayerIsWeird")] public static extern double PlayerIsWeird { get; }
        [Name("PlayerPreferFrontSeatMP")] public static extern double PlayerPreferFrontSeatMP { get; }
        [Name("PlayersDontDragMeOutOfCar")] public static extern double PlayersDontDragMeOutOfCar { get; }
        [Name("PreventAllMeleeTaunts")] public static extern double PreventAllMeleeTaunts { get; }
        [Name("PreventAutoShuffleToDriversSeat")] public static extern double PreventAutoShuffleToDriversSeat { get; }
        [Name("PreventAutoShuffleToTurretSeat")] public static extern double PreventAutoShuffleToTurretSeat { get; }
        [Name("PreventDraggedOutOfCarThreatResponse")] public static extern double PreventDraggedOutOfCarThreatResponse { get; }
        [Name("PreventPedFromReactingToBeingJacked")] public static extern double PreventPedFromReactingToBeingJacked { get; }
        [Name("PreventReactingToSilencedCloneBullets")] public static extern double PreventReactingToSilencedCloneBullets { get; }
        [Name("PreventUsingLowerPrioritySeats")] public static extern double PreventUsingLowerPrioritySeats { get; }
        [Name("PreventVehExitDueToInvalidWeapon")] public static extern double PreventVehExitDueToInvalidWeapon { get; }
        [Name("PutOnMotorcycleHelmet")] public static extern double PutOnMotorcycleHelmet { get; }
        [Name("RagdollingOnBoat")] public static extern double RagdollingOnBoat { get; }
        [Name("RemoveDeadExtraFarAway")] public static extern double RemoveDeadExtraFarAway { get; }
        [Name("RidingTrain")] public static extern double RidingTrain { get; }
        [Name("RunFromFiresAndExplosions")] public static extern double RunFromFiresAndExplosions { get; }
        [Name("ShootingAnimFlag")] public static extern double ShootingAnimFlag { get; }
        [Name("ShouldChargeNow")] public static extern double ShouldChargeNow { get; }
        [Name("ShouldFixIfNoCollision")] public static extern double ShouldFixIfNoCollision { get; }
        [Name("ShoutToGroupOnPlayerMelee")] public static extern double ShoutToGroupOnPlayerMelee { get; }
        [Name("Shrink")] public static extern double Shrink { get; }
        [Name("SlopeDetected")] public static extern double SlopeDetected { get; }
        [Name("StairsDetected")] public static extern double StairsDetected { get; }
        [Name("StayInDefensiveAreaWhenInVehicle")] public static extern double StayInDefensiveAreaWhenInVehicle { get; }
        [Name("SuperDead")] public static extern double SuperDead { get; }
        [Name("SwatHeliSpawnWithinLastSpottedLocation")] public static extern double SwatHeliSpawnWithinLastSpottedLocation { get; }
        [Name("TeleportToLeaderVehicle")] public static extern double TeleportToLeaderVehicle { get; }
        [Name("ThisPedIsATargetPriorityForAI")] public static extern double ThisPedIsATargetPriorityForAI { get; }
        [Name("TreatAsPlayerDuringTargeting")] public static extern double TreatAsPlayerDuringTargeting { get; }
        [Name("TreatDislikeAsHateWhenInCombat")] public static extern double TreatDislikeAsHateWhenInCombat { get; }
        [Name("TreatNonFriendlyAsHateWhenInCombat")] public static extern double TreatNonFriendlyAsHateWhenInCombat { get; }
        [Name("UpperBodyDamageAnimsOnly")] public static extern double UpperBodyDamageAnimsOnly { get; }
        [Name("UseGoToPointForScenarioNavigation")] public static extern double UseGoToPointForScenarioNavigation { get; }
        [Name("UseKinematicModeWhenStationary")] public static extern double UseKinematicModeWhenStationary { get; }
        [Name("UseLockpickVehicleEntryAnimations")] public static extern double UseLockpickVehicleEntryAnimations { get; }
        [Name("UseNormalExplosionDamageWhenBlownUpInVehicle")] public static extern double UseNormalExplosionDamageWhenBlownUpInVehicle { get; }
        [Name("UseReserveParachute")] public static extern double UseReserveParachute { get; }
        [Name("UseSloMoBloodVfx")] public static extern double UseSloMoBloodVfx { get; }
        [Name("UseTargetPerceptionForCreatingAimedAtEvents")] public static extern double UseTargetPerceptionForCreatingAimedAtEvents { get; }
        [Name("UsingCoverPoint")] public static extern double UsingCoverPoint { get; }
        [Name("UsingScenario")] public static extern double UsingScenario { get; }
        [Name("VaultFromCover")] public static extern double VaultFromCover { get; }
        [Name("VisibleOnScreen")] public static extern double VisibleOnScreen { get; }
        [Name("WaitForDirectEntryPointToBeFreeWhenExiting")] public static extern double WaitForDirectEntryPointToBeFreeWhenExiting { get; }
        [Name("WaitingForPlayerControlInterrupt")] public static extern double WaitingForPlayerControlInterrupt { get; }
        [Name("WasOnGround")] public static extern double WasOnGround { get; }
        [Name("WasShooting")] public static extern double WasShooting { get; }
        [Name("WasSwimming")] public static extern double WasSwimming { get; }
        [Name("WillArrestRatherThanJack")] public static extern double WillArrestRatherThanJack { get; }
        [Name("WillCommandeerRatherThanJack")] public static extern double WillCommandeerRatherThanJack { get; }
        [Name("WillJackAnyPlayer")] public static extern double WillJackAnyPlayer { get; }
        [Name("WillJackWantedPlayersRatherThanStealCar")] public static extern double WillJackWantedPlayersRatherThanStealCar { get; }
        [Name("WillNotHotwireLawEnforcementVehicle")] public static extern double WillNotHotwireLawEnforcementVehicle { get; }
        [Name("WillTakeDamageWhenVehicleCrashes")] public static extern double WillTakeDamageWhenVehicleCrashes { get; }
    }

    [External, Name("Program.RuntimeApi.PedModelInfo")]
    public static class PedModelInfo
    {
        [Template("Program.RuntimeApi.PedModelInfo.get(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Get(object @model);
    }

    [External, Name("Program.RuntimeApi.Permission")]
    public static class Permission
    {
        public const string Value0 = "NONE";
        public const string Value1 = "SCREEN_CAPTURE";
        public const string Value2 = "WEBRTC";
        public const string Value3 = "CLIPBOARD_ACCESS";
        public const string Value4 = "EXTENDED_VOICE_API";
        public const string Value5 = "All";
        [Name("All")] public static extern double All { get; }
        [Name("CLIPBOARD_ACCESS")] public static extern double CLIPBOARD_ACCESS { get; }
        [Name("EXTENDED_VOICE_API")] public static extern double EXTENDED_VOICE_API { get; }
        [Name("NONE")] public static extern double NONE { get; }
        [Name("SCREEN_CAPTURE")] public static extern double SCREEN_CAPTURE { get; }
        [Name("WEBRTC")] public static extern double WEBRTC { get; }
    }

    [External, Name("Program.RuntimeApi.RadioStation")]
    public static class RadioStation
    {
        public const string Value0 = "LosSantosRockRadio";
        public const string Value1 = "NonStopPopFm";
        public const string Value10 = "TheBlueArk";
        public const string Value11 = "WorldWideFm";
        public const string Value12 = "FlyloFm";
        public const string Value13 = "TheLowdown";
        public const string Value14 = "RadioMirrorPark";
        public const string Value15 = "Space";
        public const string Value16 = "VinewoodBoulevardRadio";
        public const string Value17 = "SelfRadio";
        public const string Value18 = "TheLab";
        public const string Value2 = "RadioLosSantos";
        public const string Value255 = "RadioOff";
        public const string Value3 = "ChannelX";
        public const string Value4 = "WestCoastTalkRadio";
        public const string Value5 = "RebelRadio";
        public const string Value6 = "SoulwaxFm";
        public const string Value7 = "EastLosFm";
        public const string Value8 = "WestCoastClassics";
        public const string Value9 = "BlaineCountyRadio";
        [Name("BlaineCountyRadio")] public static extern double BlaineCountyRadio { get; }
        [Name("ChannelX")] public static extern double ChannelX { get; }
        [Name("EastLosFm")] public static extern double EastLosFm { get; }
        [Name("FlyloFm")] public static extern double FlyloFm { get; }
        [Name("LosSantosRockRadio")] public static extern double LosSantosRockRadio { get; }
        [Name("NonStopPopFm")] public static extern double NonStopPopFm { get; }
        [Name("RadioLosSantos")] public static extern double RadioLosSantos { get; }
        [Name("RadioMirrorPark")] public static extern double RadioMirrorPark { get; }
        [Name("RadioOff")] public static extern double RadioOff { get; }
        [Name("RebelRadio")] public static extern double RebelRadio { get; }
        [Name("SelfRadio")] public static extern double SelfRadio { get; }
        [Name("SoulwaxFm")] public static extern double SoulwaxFm { get; }
        [Name("Space")] public static extern double Space { get; }
        [Name("TheBlueArk")] public static extern double TheBlueArk { get; }
        [Name("TheLab")] public static extern double TheLab { get; }
        [Name("TheLowdown")] public static extern double TheLowdown { get; }
        [Name("VinewoodBoulevardRadio")] public static extern double VinewoodBoulevardRadio { get; }
        [Name("WestCoastClassics")] public static extern double WestCoastClassics { get; }
        [Name("WestCoastTalkRadio")] public static extern double WestCoastTalkRadio { get; }
        [Name("WorldWideFm")] public static extern double WorldWideFm { get; }
    }

    [External, Name("Program.RuntimeApi.Seat")]
    public static class Seat
    {
        public const string Value1 = "Driver";
        [Name("Driver")] public static extern double Driver { get; }
    }

    [External, Name("Program.RuntimeApi.SortOrderEnum")]
    public static class SortOrderEnum
    {
        [Name("Ascending")] public static extern double Ascending { get; }
        [Name("Descending")] public static extern double Descending { get; }
        [Name("NoSorting")] public static extern double NoSorting { get; }
    }

    [External, Name("Program.RuntimeApi.Timers")]
    public static class Timers
    {
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("everyTick"), ExpandParams] public static extern dynamic EveryTick(Delegate @callback, params object[] @args);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Template("Program.RuntimeApi.Timers.isValid(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsValid(object @timer);
        [Name("nextTick"), ExpandParams] public static extern dynamic NextTick(Delegate @callback, params object[] @args);
        [Name("setInterval"), ExpandParams] public static extern dynamic SetInterval(Delegate @callback, double @delay, params object[] @args);
        [Name("setTimeout"), ExpandParams] public static extern dynamic SetTimeout(Delegate @callback, double @delay, params object[] @args);
    }

    [External, Name("Program.RuntimeApi.Utils")]
    public static class Utils
    {
        [Name("ConsoleCommand")] public static extern dynamic ConsoleCommand { get; }
        [Name("EveryTick")] public static extern dynamic EveryTick { get; }
        [Name("Interval")] public static extern dynamic Interval { get; }
        [Name("NextTick")] public static extern dynamic NextTick { get; }
        [Name("Timeout")] public static extern dynamic Timeout { get; }
        [Name("Timer")] public static extern dynamic Timer { get; }
        [Template("Program.RuntimeApi.Utils.assert(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic Assert(object @assertion, string @message);
        [Template("Program.RuntimeApi.Utils.assert(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Assert(object @assertion);
        [Template("Program.RuntimeApi.Utils.getClosestPlayer(Program.RuntimeApi.csPlain({0}))")] public static extern Player GetClosestPlayer(object @options);
        [Name("getClosestPlayer")] public static extern Player GetClosestPlayer();
        [Template("Program.RuntimeApi.Utils.getClosestVehicle(Program.RuntimeApi.csPlain({0}))")] public static extern VehicleRef GetClosestVehicle(object @options);
        [Name("getClosestVehicle")] public static extern VehicleRef GetClosestVehicle();
        [Template("Program.RuntimeApi.Utils.inspect(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern string Inspect(object @value, object @options);
        [Template("Program.RuntimeApi.Utils.inspect(Program.RuntimeApi.csPlain({0}))")] public static extern string Inspect(object @value);
        [Name("wait")] public static extern dynamic Wait(double @milliseconds);
        [Name("waitFor")] public static extern dynamic WaitFor(Func<dynamic> @condition, double @timeout);
        [Name("waitFor")] public static extern dynamic WaitFor(Func<dynamic> @condition);
    }

    [External, Name("Program.RuntimeApi.VehicleBumper")]
    public static class VehicleBumper
    {
        public const string Value0 = "Front";
        public const string Value1 = "Rear";
        [Name("Front")] public static extern double Front { get; }
        [Name("Rear")] public static extern double Rear { get; }
    }

    [External, Name("Program.RuntimeApi.VehicleBumperDamage")]
    public static class VehicleBumperDamage
    {
        public const string Value0 = "NotDamaged";
        public const string Value1 = "Damaged";
        public const string Value2 = "None";
        [Name("Damaged")] public static extern double Damaged { get; }
        [Name("None")] public static extern double None { get; }
        [Name("NotDamaged")] public static extern double NotDamaged { get; }
    }

    [External, Name("Program.RuntimeApi.VehicleDoor")]
    public static class VehicleDoor
    {
        public const string Value0 = "DriverFront";
        public const string Value1 = "PassengerFront";
        public const string Value2 = "DriverRear";
        public const string Value3 = "PassengerRear";
        public const string Value4 = "Hood";
        public const string Value5 = "Trunk";
        [Name("DriverFront")] public static extern double DriverFront { get; }
        [Name("DriverRear")] public static extern double DriverRear { get; }
        [Name("Hood")] public static extern double Hood { get; }
        [Name("PassengerFront")] public static extern double PassengerFront { get; }
        [Name("PassengerRear")] public static extern double PassengerRear { get; }
        [Name("Trunk")] public static extern double Trunk { get; }
    }

    [External, Name("Program.RuntimeApi.VehicleDoorState")]
    public static class VehicleDoorState
    {
        public const string Value0 = "Closed";
        public const string Value1 = "OpenedLevel1";
        public const string Value2 = "OpenedLevel2";
        public const string Value255 = "Unknown";
        public const string Value3 = "OpenedLevel3";
        public const string Value4 = "OpenedLevel4";
        public const string Value5 = "OpenedLevel5";
        public const string Value6 = "OpenedLevel6";
        public const string Value7 = "OpenedLevel7";
        [Name("Closed")] public static extern double Closed { get; }
        [Name("OpenedLevel1")] public static extern double OpenedLevel1 { get; }
        [Name("OpenedLevel2")] public static extern double OpenedLevel2 { get; }
        [Name("OpenedLevel3")] public static extern double OpenedLevel3 { get; }
        [Name("OpenedLevel4")] public static extern double OpenedLevel4 { get; }
        [Name("OpenedLevel5")] public static extern double OpenedLevel5 { get; }
        [Name("OpenedLevel6")] public static extern double OpenedLevel6 { get; }
        [Name("OpenedLevel7")] public static extern double OpenedLevel7 { get; }
        [Name("Unknown")] public static extern double Unknown { get; }
    }

    [External, Name("Program.RuntimeApi.VehicleLockState")]
    public static class VehicleLockState
    {
        public const string Value0 = "None";
        public const string Value1 = "Unlocked";
        public const string Value2 = "Locked";
        public const string Value3 = "LockoutPlayerOnly";
        public const string Value4 = "LockPlayerInside";
        public const string Value5 = "InitiallyLocked";
        public const string Value6 = "ForceDoorsShut";
        public const string Value7 = "LockedCanBeDamaged";
        [Name("ForceDoorsShut")] public static extern double ForceDoorsShut { get; }
        [Name("InitiallyLocked")] public static extern double InitiallyLocked { get; }
        [Name("Locked")] public static extern double Locked { get; }
        [Name("LockedCanBeDamaged")] public static extern double LockedCanBeDamaged { get; }
        [Name("LockoutPlayerOnly")] public static extern double LockoutPlayerOnly { get; }
        [Name("LockPlayerInside")] public static extern double LockPlayerInside { get; }
        [Name("None")] public static extern double None { get; }
        [Name("Unlocked")] public static extern double Unlocked { get; }
    }

    [External, Name("Program.RuntimeApi.VehicleModType")]
    public static class VehicleModType
    {
        public const string Value0 = "Spoiler";
        public const string Value1 = "FrontBumper";
        public const string Value10 = "Roof";
        public const string Value11 = "Engine";
        public const string Value12 = "Brakes";
        public const string Value13 = "Transmission";
        public const string Value14 = "Horn";
        public const string Value15 = "Suspension";
        public const string Value16 = "Armor";
        public const string Value17 = "Unk1";
        public const string Value18 = "Turbo";
        public const string Value19 = "Unk2";
        public const string Value2 = "RearBumper";
        public const string Value20 = "TireSmoke";
        public const string Value21 = "Unk3";
        public const string Value22 = "XenonLights";
        public const string Value23 = "FrontWheels";
        public const string Value24 = "BackWheels";
        public const string Value25 = "Plateholder";
        public const string Value26 = "VanityPlates";
        public const string Value27 = "TrimDesign";
        public const string Value28 = "Ornaments";
        public const string Value29 = "Dashboard";
        public const string Value3 = "SideSkirt";
        public const string Value30 = "Dial";
        public const string Value31 = "DoorSpeaker";
        public const string Value32 = "Seats";
        public const string Value33 = "SteeringWheel";
        public const string Value34 = "ColumnShifterLeavers";
        public const string Value35 = "Plaques";
        public const string Value36 = "Speakers";
        public const string Value37 = "Trunk";
        public const string Value38 = "Hydraulics";
        public const string Value39 = "EngineBlock";
        public const string Value4 = "Exhaust";
        public const string Value40 = "AirFilter";
        public const string Value41 = "Struts";
        public const string Value42 = "ArchCover";
        public const string Value43 = "Aerials";
        public const string Value44 = "Trim";
        public const string Value45 = "Tank";
        public const string Value46 = "Windows";
        public const string Value47 = "Unk4";
        public const string Value48 = "Livery";
        public const string Value5 = "Frame";
        public const string Value6 = "Grille";
        public const string Value7 = "Hood";
        public const string Value8 = "Fender";
        public const string Value9 = "RightFender";
        [Name("Aerials")] public static extern double Aerials { get; }
        [Name("AirFilter")] public static extern double AirFilter { get; }
        [Name("ArchCover")] public static extern double ArchCover { get; }
        [Name("Armor")] public static extern double Armor { get; }
        [Name("BackWheels")] public static extern double BackWheels { get; }
        [Name("Brakes")] public static extern double Brakes { get; }
        [Name("ColumnShifterLeavers")] public static extern double ColumnShifterLeavers { get; }
        [Name("Dashboard")] public static extern double Dashboard { get; }
        [Name("Dial")] public static extern double Dial { get; }
        [Name("DoorSpeaker")] public static extern double DoorSpeaker { get; }
        [Name("Engine")] public static extern double Engine { get; }
        [Name("EngineBlock")] public static extern double EngineBlock { get; }
        [Name("Exhaust")] public static extern double Exhaust { get; }
        [Name("Fender")] public static extern double Fender { get; }
        [Name("Frame")] public static extern double Frame { get; }
        [Name("FrontBumper")] public static extern double FrontBumper { get; }
        [Name("FrontWheels")] public static extern double FrontWheels { get; }
        [Name("Grille")] public static extern double Grille { get; }
        [Name("Hood")] public static extern double Hood { get; }
        [Name("Horn")] public static extern double Horn { get; }
        [Name("Hydraulics")] public static extern double Hydraulics { get; }
        [Name("Livery")] public static extern double Livery { get; }
        [Name("Ornaments")] public static extern double Ornaments { get; }
        [Name("Plaques")] public static extern double Plaques { get; }
        [Name("Plateholder")] public static extern double Plateholder { get; }
        [Name("RearBumper")] public static extern double RearBumper { get; }
        [Name("RightFender")] public static extern double RightFender { get; }
        [Name("Roof")] public static extern double Roof { get; }
        [Name("Seats")] public static extern double Seats { get; }
        [Name("SideSkirt")] public static extern double SideSkirt { get; }
        [Name("Speakers")] public static extern double Speakers { get; }
        [Name("Spoiler")] public static extern double Spoiler { get; }
        [Name("SteeringWheel")] public static extern double SteeringWheel { get; }
        [Name("Struts")] public static extern double Struts { get; }
        [Name("Suspension")] public static extern double Suspension { get; }
        [Name("Tank")] public static extern double Tank { get; }
        [Name("TireSmoke")] public static extern double TireSmoke { get; }
        [Name("Transmission")] public static extern double Transmission { get; }
        [Name("Trim")] public static extern double Trim { get; }
        [Name("TrimDesign")] public static extern double TrimDesign { get; }
        [Name("Trunk")] public static extern double Trunk { get; }
        [Name("Turbo")] public static extern double Turbo { get; }
        [Name("Unk1")] public static extern double Unk1 { get; }
        [Name("Unk2")] public static extern double Unk2 { get; }
        [Name("Unk3")] public static extern double Unk3 { get; }
        [Name("Unk4")] public static extern double Unk4 { get; }
        [Name("VanityPlates")] public static extern double VanityPlates { get; }
        [Name("Windows")] public static extern double Windows { get; }
        [Name("XenonLights")] public static extern double XenonLights { get; }
    }

    [External, Name("Program.RuntimeApi.VehicleModelInfo")]
    public static class VehicleModelInfo
    {
        [Name("loadedVehicleModels")] public static extern double[] LoadedVehicleModels { get; }
        [Template("Program.RuntimeApi.VehicleModelInfo.get(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Get(object @model);
    }

    [External, Name("Program.RuntimeApi.VehiclePart")]
    public static class VehiclePart
    {
        public const string Value0 = "FrontLeft";
        public const string Value1 = "FrontRight";
        public const string Value2 = "MiddleLeft";
        public const string Value3 = "MiddleRight";
        public const string Value4 = "RearLeft";
        public const string Value5 = "RearRight";
        [Name("FrontLeft")] public static extern double FrontLeft { get; }
        [Name("FrontRight")] public static extern double FrontRight { get; }
        [Name("MiddleLeft")] public static extern double MiddleLeft { get; }
        [Name("MiddleRight")] public static extern double MiddleRight { get; }
        [Name("RearLeft")] public static extern double RearLeft { get; }
        [Name("RearRight")] public static extern double RearRight { get; }
    }

    [External, Name("Program.RuntimeApi.VehiclePartDamage")]
    public static class VehiclePartDamage
    {
        public const string Value0 = "NotDamaged";
        public const string Value1 = "DamagedLevel1";
        public const string Value2 = "DamagedLevel2";
        public const string Value3 = "DamagedLevel3";
        [Name("DamagedLevel1")] public static extern double DamagedLevel1 { get; }
        [Name("DamagedLevel2")] public static extern double DamagedLevel2 { get; }
        [Name("DamagedLevel3")] public static extern double DamagedLevel3 { get; }
        [Name("NotDamaged")] public static extern double NotDamaged { get; }
    }

    [External, Name("Program.RuntimeApi.VoiceConnectionState")]
    public static class VoiceConnectionState
    {
        [Name("Connected")] public static extern double Connected { get; }
        [Name("Connecting")] public static extern double Connecting { get; }
        [Name("Disconnected")] public static extern double Disconnected { get; }
    }

    [External, Name("Program.RuntimeApi.WeaponModelInfo")]
    public static class WeaponModelInfo
    {
        [Template("Program.RuntimeApi.WeaponModelInfo.get(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Get(object @weapon);
    }

    [External, Name("Program.RuntimeApi.WeatherType")]
    public static class WeatherType
    {
        public const string Value0 = "ExtraSunny";
        public const string Value1 = "Clear";
        public const string Value10 = "Snow";
        public const string Value11 = "Blizzard";
        public const string Value12 = "Snowlight";
        public const string Value13 = "Xmas";
        public const string Value14 = "Halloween";
        public const string Value2 = "Clouds";
        public const string Value3 = "Smog";
        public const string Value4 = "Foggy";
        public const string Value5 = "Overcast";
        public const string Value6 = "Rain";
        public const string Value7 = "Thunder";
        public const string Value8 = "Clearing";
        public const string Value9 = "Neutral";
        [Name("Blizzard")] public static extern double Blizzard { get; }
        [Name("Clear")] public static extern double Clear { get; }
        [Name("Clearing")] public static extern double Clearing { get; }
        [Name("Clouds")] public static extern double Clouds { get; }
        [Name("ExtraSunny")] public static extern double ExtraSunny { get; }
        [Name("Foggy")] public static extern double Foggy { get; }
        [Name("Halloween")] public static extern double Halloween { get; }
        [Name("Neutral")] public static extern double Neutral { get; }
        [Name("Overcast")] public static extern double Overcast { get; }
        [Name("Rain")] public static extern double Rain { get; }
        [Name("Smog")] public static extern double Smog { get; }
        [Name("Snow")] public static extern double Snow { get; }
        [Name("Snowlight")] public static extern double Snowlight { get; }
        [Name("Thunder")] public static extern double Thunder { get; }
        [Name("Xmas")] public static extern double Xmas { get; }
    }

    [External, Name("Program.RuntimeApi.WindowTint")]
    public static class WindowTint
    {
        public const string Value0 = "None";
        public const string Value1 = "PureBlack";
        public const string Value2 = "DarkSmoke";
        public const string Value3 = "LightSmoke";
        public const string Value4 = "Stock";
        public const string Value5 = "Limo";
        public const string Value6 = "Green";
        [Name("DarkSmoke")] public static extern double DarkSmoke { get; }
        [Name("Green")] public static extern double Green { get; }
        [Name("LightSmoke")] public static extern double LightSmoke { get; }
        [Name("Limo")] public static extern double Limo { get; }
        [Name("None")] public static extern double None { get; }
        [Name("PureBlack")] public static extern double PureBlack { get; }
        [Name("Stock")] public static extern double Stock { get; }
    }

    [External, Name("Program.RuntimeApi.WorldPropState")]
    public static class WorldPropState
    {
        [Name("Deleted")] public static extern double Deleted { get; }
    }

    [External, Name("Program.RuntimeApi.WorldStateKind")]
    public static class WorldStateKind
    {
        [Name("BrokenGlass")] public static extern double BrokenGlass { get; }
        [Name("Door")] public static extern double Door { get; }
        [Name("Glass")] public static extern double Glass { get; }
        [Name("Prop")] public static extern double Prop { get; }
    }

    [External, Name("Program.RuntimeApi.console")]
    public static class GameConsole
    {
        [Template("Program.RuntimeApi.console.addCommand(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csHandler({1}))")] public static extern void AddCommand(object @options, Delegate @handler);
        [Name("removeCommand")] public static extern bool RemoveCommand(string @name);
    }

    [External, Name("Program.RuntimeApi.worldObjects")]
    public static class WorldObjects
    {
        [Template("Program.RuntimeApi.worldObjects.list(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public static extern dynamic List(object @position, double @radius, double @dimension);
        [Template("Program.RuntimeApi.worldObjects.list(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic List(object @position, double @radius);
        [Template("Program.RuntimeApi.worldObjects.list(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic List(object @position);
        [Name("memory")] public static extern dynamic Memory();
        [Template("Program.RuntimeApi.worldObjects.pin(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public static extern dynamic Pin(object @position, double @radius, double @dimension);
        [Template("Program.RuntimeApi.worldObjects.pin(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic Pin(object @position, double @radius);
        [Template("Program.RuntimeApi.worldObjects.pin(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Pin(object @position);
        [Template("Program.RuntimeApi.worldObjects.reset(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public static extern dynamic Reset(object @position, double @radius, double @dimension);
        [Template("Program.RuntimeApi.worldObjects.reset(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic Reset(object @position, double @radius);
        [Template("Program.RuntimeApi.worldObjects.reset(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Reset(object @position);
        [Template("Program.RuntimeApi.worldObjects.unpin(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public static extern dynamic Unpin(object @position, double @radius, double @dimension);
        [Template("Program.RuntimeApi.worldObjects.unpin(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic Unpin(object @position, double @radius);
        [Template("Program.RuntimeApi.worldObjects.unpin(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Unpin(object @position);
    }

    [External, Name("Program.RuntimeApi.AreaBlip")]
    public class AreaBlip
    {
        [Template("{0}")] public static extern implicit operator BaseObject(AreaBlip value);
        [Template("{0}")] public static extern implicit operator WorldObject(AreaBlip value);
        [Template("{0}")] public static extern implicit operator Blip(AreaBlip value);
        public extern AreaBlip(double @x, double @y, double @z, double @width, double @height, bool @global);
        public extern AreaBlip(double @x, double @y, double @z, double @width, double @height);
        [Name("all")] public static extern AreaBlip[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; [Template("{this}.attachedTo = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("blipType")] public extern double BlipType { get; set; }
        [Name("bright")] public extern bool Bright { get; set; }
        [Name("category")] public extern double Category { get; set; }
        [Name("color")] public extern double Color { get; set; }
        [Name("crewIndicatorVisible")] public extern bool CrewIndicatorVisible { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("display")] public extern double Display { get; set; }
        [Name("flashes")] public extern bool Flashes { get; set; }
        [Name("flashesAlternate")] public extern bool FlashesAlternate { get; set; }
        [Name("flashInterval")] public extern double FlashInterval { get; set; }
        [Name("flashTimer")] public extern double FlashTimer { get; set; }
        [Name("friendIndicatorVisible")] public extern bool FriendIndicatorVisible { get; set; }
        [Name("gxtName")] public extern string GxtName { get; set; }
        [Name("heading")] public extern double Heading { get; set; }
        [Name("headingIndicatorVisible")] public extern bool HeadingIndicatorVisible { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("name")] public extern dynamic Name { get; [Template("{this}.name = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern RGBA RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("secondaryColor")] public extern RGBA SecondaryColor { get; set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("targets")] public extern Player[] Targets { get; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("width")] public extern dynamic Width { get; [Template("{this}.width = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("getByID")] public static extern AreaBlip GetByID(double @id);
        [Name("addTarget")] public extern void AddTarget(Player @player);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("removeTarget")] public extern void RemoveTarget(Player @player);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.BaseObject")]
    public class BaseObject
    {
        private extern BaseObject();
        [Name("all")] public static extern BaseObject[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("id")] public extern double Id { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern BaseObject GetByID(double @type, double @id);
        [Name("getByID")] public static extern BaseObject GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Blip")]
    public class Blip
    {
        private extern Blip();
        [Template("{0}")] public static extern implicit operator BaseObject(Blip value);
        [Template("{0}")] public static extern implicit operator WorldObject(Blip value);
        [Name("all")] public static extern Blip[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; [Template("{this}.attachedTo = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("blipType")] public extern double BlipType { get; set; }
        [Name("bright")] public extern bool Bright { get; set; }
        [Name("category")] public extern double Category { get; set; }
        [Name("color")] public extern double Color { get; set; }
        [Name("crewIndicatorVisible")] public extern bool CrewIndicatorVisible { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("display")] public extern double Display { get; set; }
        [Name("flashes")] public extern bool Flashes { get; set; }
        [Name("flashesAlternate")] public extern bool FlashesAlternate { get; set; }
        [Name("flashInterval")] public extern double FlashInterval { get; set; }
        [Name("flashTimer")] public extern double FlashTimer { get; set; }
        [Name("friendIndicatorVisible")] public extern bool FriendIndicatorVisible { get; set; }
        [Name("gxtName")] public extern string GxtName { get; set; }
        [Name("heading")] public extern double Heading { get; set; }
        [Name("headingIndicatorVisible")] public extern bool HeadingIndicatorVisible { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("name")] public extern dynamic Name { get; [Template("{this}.name = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern RGBA RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("secondaryColor")] public extern RGBA SecondaryColor { get; set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("targets")] public extern Player[] Targets { get; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("width")] public extern dynamic Width { get; [Template("{this}.width = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("getByID")] public static extern Blip GetByID(double @id);
        [Name("addTarget")] public extern void AddTarget(Player @player);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("removeTarget")] public extern void RemoveTarget(Player @player);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Checkpoint")]
    public class Checkpoint
    {
        [Template("{0}")] public static extern implicit operator BaseObject(Checkpoint value);
        [Template("{0}")] public static extern implicit operator WorldObject(Checkpoint value);
        [Template("{0}")] public static extern implicit operator Colshape(Checkpoint value);
        public extern Checkpoint(double @type, object @pos, double @radius, double @height, object @color, double @streamingDistance);
        public extern Checkpoint(double @type, object @pos, double @radius, double @height, object @color);
        public extern Checkpoint(double @type, object @pos, double @radius, double @height);
        public extern Checkpoint(double @type, object @pos, double @radius);
        public extern Checkpoint(double @type, object @pos);
        public extern Checkpoint(double @type, double @x, double @y, double @z, double @radius, double @height, double @r, double @g, double @b, double @a, double @streamingDistance);
        public extern Checkpoint(double @type, double @x, double @y, double @z, double @radius, double @height, double @r, double @g, double @b, double @a);
        public extern Checkpoint(double @type, double @x, double @y, double @z, double @radius, double @height, double @r, double @g, double @b);
        public extern Checkpoint(double @type, double @x, double @y, double @z, double @radius, double @height, double @r, double @g);
        public extern Checkpoint(double @type, double @x, double @y, double @z, double @radius, double @height, double @r);
        public extern Checkpoint(double @type, double @x, double @y, double @z, double @radius, double @height);
        public extern Checkpoint(double @type, double @x, double @y, double @z, double @radius);
        public extern Checkpoint(double @type, double @x, double @y, double @z);
        [Name("all")] public static extern Checkpoint[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("checkpointType")] public extern double CheckpointType { get; set; }
        [Name("color")] public extern RGBA Color { get; set; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern double Height { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; set; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern double MinZ { get; set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern double Radius { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern Checkpoint GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Colshape")]
    public class Colshape
    {
        private extern Colshape();
        [Template("{0}")] public static extern implicit operator BaseObject(Colshape value);
        [Template("{0}")] public static extern implicit operator WorldObject(Colshape value);
        [Name("all")] public static extern Colshape[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern dynamic Max { get; }
        [Name("maxZ")] public extern dynamic MaxZ { get; [Template("{this}.maxZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("min")] public extern dynamic Min { get; }
        [Name("minZ")] public extern dynamic MinZ { get; [Template("{this}.minZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern Colshape GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeBox")]
    public class ColshapeBox
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeBox value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeBox value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeBox value);
        public extern ColshapeBox(double @x, double @y, double @z, double @halfX, double @halfY, double @halfZ);
        public extern ColshapeBox(double @x, double @y, double @z, double @halfX, double @halfY);
        public extern ColshapeBox(double @x, double @y, double @z, double @halfX);
        public extern ColshapeBox(double @x, double @y, double @z);
        [Name("all")] public static extern ColshapeBox[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern dynamic MaxZ { get; [Template("{this}.maxZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern dynamic MinZ { get; [Template("{this}.minZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern dynamic Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ColshapeBox GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeCircle")]
    public class ColshapeCircle
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeCircle value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeCircle value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeCircle value);
        public extern ColshapeCircle(double @x, double @y, double @radius);
        public extern ColshapeCircle(double @x, double @y);
        [Name("all")] public static extern ColshapeCircle[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern dynamic Max { get; }
        [Name("maxZ")] public extern dynamic MaxZ { get; [Template("{this}.maxZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("min")] public extern dynamic Min { get; }
        [Name("minZ")] public extern dynamic MinZ { get; [Template("{this}.minZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern dynamic Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern double Radius { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ColshapeCircle GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeCuboid")]
    public class ColshapeCuboid
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeCuboid value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeCuboid value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeCuboid value);
        public extern ColshapeCuboid(double @x1, double @y1, double @z1, double @x2, double @y2, double @z2);
        [Name("all")] public static extern ColshapeCuboid[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern dynamic MaxZ { get; [Template("{this}.maxZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern dynamic MinZ { get; [Template("{this}.minZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern dynamic Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ColshapeCuboid GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeCylinder")]
    public class ColshapeCylinder
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeCylinder value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeCylinder value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeCylinder value);
        public extern ColshapeCylinder(double @x, double @y, double @z, double @radius, double @height);
        public extern ColshapeCylinder(double @x, double @y, double @z, double @radius);
        public extern ColshapeCylinder(double @x, double @y, double @z);
        [Name("all")] public static extern ColshapeCylinder[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern double Height { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern dynamic Max { get; }
        [Name("maxZ")] public extern dynamic MaxZ { get; [Template("{this}.maxZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("min")] public extern dynamic Min { get; }
        [Name("minZ")] public extern dynamic MinZ { get; [Template("{this}.minZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern dynamic Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern double Radius { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ColshapeCylinder GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapePolygon")]
    public class ColshapePolygon
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapePolygon value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapePolygon value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapePolygon value);
        public extern ColshapePolygon(double @minZ, double @maxZ, object[] @points);
        public extern ColshapePolygon(double @minZ, double @maxZ, double[] @points);
        [Name("all")] public static extern ColshapePolygon[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern dynamic Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; set; }
        [Name("min")] public extern dynamic Min { get; }
        [Name("minZ")] public extern double MinZ { get; set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ColshapePolygon GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeRectangle")]
    public class ColshapeRectangle
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeRectangle value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeRectangle value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeRectangle value);
        public extern ColshapeRectangle(double @x1, double @y1, double @x2, double @y2);
        [Name("all")] public static extern ColshapeRectangle[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector2 Max { get; }
        [Name("maxZ")] public extern dynamic MaxZ { get; [Template("{this}.maxZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("min")] public extern Vector2 Min { get; }
        [Name("minZ")] public extern dynamic MinZ { get; [Template("{this}.minZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern dynamic Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ColshapeRectangle GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeSphere")]
    public class ColshapeSphere
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeSphere value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeSphere value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeSphere value);
        public extern ColshapeSphere(double @x, double @y, double @z, double @radius);
        public extern ColshapeSphere(double @x, double @y, double @z);
        [Name("all")] public static extern ColshapeSphere[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern dynamic Max { get; }
        [Name("maxZ")] public extern dynamic MaxZ { get; [Template("{this}.maxZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("min")] public extern dynamic Min { get; }
        [Name("minZ")] public extern dynamic MinZ { get; [Template("{this}.minZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern dynamic Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("radius")] public extern double Radius { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ColshapeSphere GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ConnectionInfo")]
    public class ConnectionInfo
    {
        private extern ConnectionInfo();
        [Name("all")] public static extern ConnectionInfo[] All { get; }
        [Name("authToken")] public extern string AuthToken { get; }
        [Name("branch")] public extern string Branch { get; }
        [Name("build")] public extern double Build { get; }
        [Name("cdnUrl")] public extern string CdnUrl { get; }
        [Name("cloudAuthResult")] public extern double CloudAuthResult { get; }
        [Name("cloudID")] public extern string CloudID { get; }
        [Name("discordUserID")] public extern string DiscordUserID { get; }
        [Name("hwid3")] public extern string Hwid3 { get; }
        [Name("hwidExHash")] public extern string HwidExHash { get; }
        [Name("hwidHash")] public extern string HwidHash { get; }
        [Name("id")] public extern double Id { get; }
        [Name("ip")] public extern string Ip { get; }
        [Name("isAccepted")] public extern bool IsAccepted { get; }
        [Name("isDebug")] public extern bool IsDebug { get; }
        [Name("name")] public extern string Name { get; }
        [Name("passwordHash")] public extern string PasswordHash { get; }
        [Name("socialClubName")] public extern string SocialClubName { get; }
        [Name("socialID")] public extern string SocialID { get; }
        [Name("text")] public extern string Text { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern ConnectionInfo GetByID(double @id);
        [Name("accept")] public extern void Accept(bool @sendNames);
        [Name("accept")] public extern void Accept();
        [Name("decline")] public extern void Decline(string @reason);
        [Name("decline")] public extern void Decline();
    }

    [External, Name("Program.RuntimeApi.Entity")]
    public class Entity
    {
        private extern Entity();
        [Template("{0}")] public static extern implicit operator BaseObject(Entity value);
        [Template("{0}")] public static extern implicit operator WorldObject(Entity value);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("attached")] public extern dynamic Attached { get; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("streamed")] public extern bool Streamed { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; set; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), Program.RuntimeApi.csPlain({4}), {5}, {6})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, object @useSoftPinning, bool @collision, bool @fixedRotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent, double @boneIndex);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("detach")] public extern dynamic Detach();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("resetNetOwner")] public extern dynamic ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern dynamic ResetNetOwner();
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setNetOwner")] public extern dynamic SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern dynamic SetNetOwner(Player @player);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
    }

    [External, Name("Program.RuntimeApi.Marker")]
    public class Marker
    {
        [Template("{0}")] public static extern implicit operator BaseObject(Marker value);
        [Template("{0}")] public static extern implicit operator WorldObject(Marker value);
        public extern Marker(double @type, object @position, object @color, double @streamingDistance);
        public extern Marker(double @type, object @position, object @color);
        public extern Marker(double @type, object @position);
        [Name("all")] public static extern Marker[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("color")] public extern RGBA Color { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("dir")] public extern Vector3 Dir { get; set; }
        [Name("faceCamera")] public extern bool FaceCamera { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("markerType")] public extern double MarkerType { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("scale")] public extern Vector3 Scale { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("target")] public extern Player Target { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern Marker GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.NativePed")]
    public class NativePed
    {
        private extern NativePed();
        [Template("{0}")] public static extern implicit operator BaseObject(NativePed value);
        [Template("{0}")] public static extern implicit operator WorldObject(NativePed value);
        [Name("all")] public static extern NativePed[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("armour")] public extern dynamic Armour { get; [Template("{this}.armour = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("bodyDepth")] public extern double BodyDepth { get; set; }
        [Name("bodyShape")] public extern double BodyShape { get; set; }
        [Name("bodyWidth")] public extern double BodyWidth { get; set; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("currentWeapon")] public extern double CurrentWeapon { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("heading")] public extern double Heading { get; }
        [Name("health")] public extern dynamic Health { get; [Template("{this}.health = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isDead")] public extern dynamic IsDead { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("maxHealth")] public extern dynamic MaxHealth { get; [Template("{this}.maxHealth = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("model")] public extern double Model { get; }
        [Name("netId")] public extern double NetId { get; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("owner")] public extern Player Owner { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("streamed")] public extern bool Streamed { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; set; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("waiting")] public extern bool Waiting { get; }
        [Name("getByID")] public static extern NativePed GetByID(double @id);
        [Name("clearTasks")] public extern dynamic ClearTasks(bool @immediately);
        [Name("clearTasks")] public extern dynamic ClearTasks();
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern dynamic Destroy();
        [Name("fetch")] public extern dynamic Fetch();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed, double @blendOutSpeed, double @duration, double @flag, double @playbackRate, bool @lockX, bool @lockY, bool @lockZ);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed, double @blendOutSpeed, double @duration, double @flag, double @playbackRate, bool @lockX, bool @lockY);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed, double @blendOutSpeed, double @duration, double @flag, double @playbackRate, bool @lockX);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed, double @blendOutSpeed, double @duration, double @flag, double @playbackRate);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed, double @blendOutSpeed, double @duration, double @flag);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed, double @blendOutSpeed, double @duration);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed, double @blendOutSpeed);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name, double @blendInSpeed);
        [Name("playAnim")] public extern dynamic PlayAnim(string @dict, string @name);
        [Name("resetNetOwner")] public extern dynamic ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern dynamic ResetNetOwner();
        [Template("{this}.setBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void SetBodyScale(object @size);
        [Name("setDimension")] public extern dynamic SetDimension(double @dimension);
        [Template("{this}.setIntoVehicle(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic SetIntoVehicle(object @vehicle, double @seat);
        [Template("{this}.setIntoVehicle(Program.RuntimeApi.csPlain({0}))")] public extern dynamic SetIntoVehicle(object @vehicle);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setNetOwner")] public extern dynamic SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern dynamic SetNetOwner(Player @player);
        [Template("{this}.setPosition(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic SetPosition(object @pos, double @heading);
        [Template("{this}.setPosition(Program.RuntimeApi.csPlain({0}))")] public extern dynamic SetPosition(object @pos);
        [Name("setStreamed")] public extern dynamic SetStreamed(bool @streamed);
        [Name("setStreamingDistance")] public extern dynamic SetStreamingDistance(double @distance);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
        [Template("{this}.taskGoStraightToCoord(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4})")] public extern dynamic TaskGoStraightToCoord(object @pos, double @speed, double @timeout, double @heading, double @slide);
        [Template("{this}.taskGoStraightToCoord(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3})")] public extern dynamic TaskGoStraightToCoord(object @pos, double @speed, double @timeout, double @heading);
        [Template("{this}.taskGoStraightToCoord(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public extern dynamic TaskGoStraightToCoord(object @pos, double @speed, double @timeout);
        [Template("{this}.taskGoStraightToCoord(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic TaskGoStraightToCoord(object @pos, double @speed);
        [Template("{this}.taskGoStraightToCoord(Program.RuntimeApi.csPlain({0}))")] public extern dynamic TaskGoStraightToCoord(object @pos);
        [Template("{this}.taskGoToCoordAnyMeans(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4}, {5})")] public extern dynamic TaskGoToCoordAnyMeans(object @pos, double @speed, double @p5, bool @p6, double @walkingStyle, double @p8);
        [Template("{this}.taskGoToCoordAnyMeans(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4})")] public extern dynamic TaskGoToCoordAnyMeans(object @pos, double @speed, double @p5, bool @p6, double @walkingStyle);
        [Template("{this}.taskGoToCoordAnyMeans(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3})")] public extern dynamic TaskGoToCoordAnyMeans(object @pos, double @speed, double @p5, bool @p6);
        [Template("{this}.taskGoToCoordAnyMeans(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public extern dynamic TaskGoToCoordAnyMeans(object @pos, double @speed, double @p5);
        [Template("{this}.taskGoToCoordAnyMeans(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic TaskGoToCoordAnyMeans(object @pos, double @speed);
        [Template("{this}.taskGoToCoordAnyMeans(Program.RuntimeApi.csPlain({0}))")] public extern dynamic TaskGoToCoordAnyMeans(object @pos);
        [Name("taskWanderStandard")] public extern dynamic TaskWanderStandard(double @p1, double @p2);
        [Name("taskWanderStandard")] public extern dynamic TaskWanderStandard(double @p1);
        [Name("taskWanderStandard")] public extern dynamic TaskWanderStandard();
    }

    [External, Name("Program.RuntimeApi.NativeVehicle")]
    public class NativeVehicle
    {
        private extern NativeVehicle();
        [Template("{0}")] public static extern implicit operator BaseObject(NativeVehicle value);
        [Template("{0}")] public static extern implicit operator WorldObject(NativeVehicle value);
        [Template("{0}")] public static extern implicit operator VehicleRef(NativeVehicle value);
        [Name("all")] public static extern NativeVehicle[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("attached")] public extern NativeVehicle Attached { get; }
        [Name("attachedTo")] public extern NativeVehicle AttachedTo { get; }
        [Name("bodyHealth")] public extern double BodyHealth { get; set; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("customPrimaryColor")] public extern RGBA CustomPrimaryColor { get; set; }
        [Name("customSecondaryColor")] public extern RGBA CustomSecondaryColor { get; set; }
        [Name("darkness")] public extern double Darkness { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("dirtLevel")] public extern double DirtLevel { get; set; }
        [Name("driver")] public extern Player Driver { get; }
        [Name("engineHealth")] public extern double EngineHealth { get; set; }
        [Name("engineOn")] public extern bool EngineOn { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("hasArmoredWindows")] public extern bool HasArmoredWindows { get; }
        [Name("hasTimedExplosion")] public extern bool HasTimedExplosion { get; }
        [Name("heading")] public extern double Heading { get; }
        [Name("highbeamsOn")] public extern bool HighbeamsOn { get; }
        [Name("id")] public extern double Id { get; }
        [Name("indicatorLights")] public extern double IndicatorLights { get; set; }
        [Name("isMissionTrain")] public extern bool IsMissionTrain { get; set; }
        [Name("isPrimaryColorRGB")] public extern bool IsPrimaryColorRGB { get; }
        [Name("isSecondaryColorRGB")] public extern bool IsSecondaryColorRGB { get; }
        [Name("isTrainCaboose")] public extern bool IsTrainCaboose { get; set; }
        [Name("isTrainEngine")] public extern bool IsTrainEngine { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("livery")] public extern double Livery { get; set; }
        [Name("lockState")] public extern double LockState { get; set; }
        [Name("model")] public extern double Model { get; }
        [Name("modKit")] public extern double ModKit { get; set; }
        [Name("neon")] public extern dynamic Neon { get; [Template("{this}.neon = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("neonColor")] public extern RGBA NeonColor { get; set; }
        [Name("netId")] public extern double NetId { get; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("nightlightOn")] public extern bool NightlightOn { get; }
        [Name("numberPlateText")] public extern string NumberPlateText { get; set; }
        [Name("owner")] public extern Player Owner { get; }
        [Name("passengers")] public extern dynamic Passengers { get; }
        [Name("pearlColor")] public extern double PearlColor { get; set; }
        [Name("petrolTankHealth")] public extern double PetrolTankHealth { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("primaryColor")] public extern double PrimaryColor { get; set; }
        [Name("quaternion")] public extern dynamic Quaternion { get; [Template("{this}.quaternion = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("rocketRefuelSpeed")] public extern double RocketRefuelSpeed { get; set; }
        [Name("roofClosed")] public extern bool RoofClosed { get; set; }
        [Name("roofState")] public extern bool RoofState { get; set; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("scriptMaxSpeed")] public extern double ScriptMaxSpeed { get; set; }
        [Name("secondaryColor")] public extern double SecondaryColor { get; set; }
        [Name("serverMade")] public extern bool ServerMade { get; }
        [Name("sirenActive")] public extern bool SirenActive { get; set; }
        [Name("steeringAngle")] public extern double SteeringAngle { get; }
        [Name("streamed")] public extern bool Streamed { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; set; }
        [Name("timedExplosionCulprit")] public extern Player TimedExplosionCulprit { get; }
        [Name("timedExplosionTime")] public extern double TimedExplosionTime { get; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("tireSmokeColor")] public extern RGBA TireSmokeColor { get; set; }
        [Name("train")] public extern dynamic Train { get; }
        [Name("trainCarriageConfigIndex")] public extern double TrainCarriageConfigIndex { get; set; }
        [Name("trainConfigIndex")] public extern double TrainConfigIndex { get; set; }
        [Name("trainCruiseSpeed")] public extern double TrainCruiseSpeed { get; set; }
        [Name("trainDirection")] public extern bool TrainDirection { get; set; }
        [Name("trainDistanceFromEngine")] public extern double TrainDistanceFromEngine { get; set; }
        [Name("trainEngineId")] public extern VehicleRef TrainEngineId { get; }
        [Name("trainForceDoorsOpen")] public extern bool TrainForceDoorsOpen { get; set; }
        [Name("trainLinkedToBackwardId")] public extern VehicleRef TrainLinkedToBackwardId { get; }
        [Name("trainLinkedToForwardId")] public extern VehicleRef TrainLinkedToForwardId { get; }
        [Name("trainPassengerCarriages")] public extern bool TrainPassengerCarriages { get; set; }
        [Name("trainRenderDerailed")] public extern bool TrainRenderDerailed { get; set; }
        [Name("trainTrackId")] public extern double TrainTrackId { get; set; }
        [Name("trainUnk1")] public extern bool TrainUnk1 { get; set; }
        [Name("trainUnk2")] public extern bool TrainUnk2 { get; set; }
        [Name("trainUnk3")] public extern bool TrainUnk3 { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("vehicleType")] public extern string VehicleType { get; }
        [Name("velocity")] public extern Vector3 Velocity { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("wheelColor")] public extern double WheelColor { get; set; }
        [Name("windowTint")] public extern double WindowTint { get; set; }
        [Name("getByID")] public static extern NativeVehicle GetByID(double @id);
        [Name("getByNetId")] public static extern NativeVehicle GetByNetId(double @netId);
        [Name("breakDoor")] public extern dynamic BreakDoor(double @door, bool @remove);
        [Name("breakDoor")] public extern dynamic BreakDoor(double @door);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern dynamic Destroy();
        [Name("doesWheelHasTire")] public extern bool DoesWheelHasTire(double @wheelId);
        [Name("getAppearanceDataBase64")] public extern string GetAppearanceDataBase64();
        [Name("getArmoredWindowHealth")] public extern double GetArmoredWindowHealth(double @windowId);
        [Name("getArmoredWindowShootCount")] public extern double GetArmoredWindowShootCount(double @windowId);
        [Name("getBumperDamageLevel")] public extern double GetBumperDamageLevel(double @bumperId);
        [Name("getDamageStatusBase64")] public extern string GetDamageStatusBase64();
        [Name("getDoorState")] public extern double GetDoorState(double @door);
        [Name("getExtra")] public extern bool GetExtra(double @extraId);
        [Name("getGamestateDataBase64")] public extern string GetGamestateDataBase64();
        [Name("getHealthDataBase64")] public extern string GetHealthDataBase64();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getPartBulletHoles")] public extern double GetPartBulletHoles(double @partId);
        [Name("getPartDamageLevel")] public extern double GetPartDamageLevel(double @partId);
        [Name("getScriptDataBase64")] public extern string GetScriptDataBase64();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getWeaponCapacity")] public extern double GetWeaponCapacity(double @weaponIndex);
        [Name("getWheelCamber")] public extern double GetWheelCamber(double @wheel);
        [Name("getWheelHasTire")] public extern bool GetWheelHasTire(double @wheelId);
        [Name("getWheelHealth")] public extern double GetWheelHealth(double @wheel);
        [Name("getWheelHeight")] public extern double GetWheelHeight(double @wheel);
        [Name("getWheelRimRadius")] public extern double GetWheelRimRadius(double @wheel);
        [Name("getWheelTrackWidth")] public extern double GetWheelTrackWidth(double @wheel);
        [Name("getWheelTyreRadius")] public extern double GetWheelTyreRadius(double @wheel);
        [Name("getWheelTyreWidth")] public extern double GetWheelTyreWidth(double @wheel);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("isLightDamaged")] public extern bool IsLightDamaged(double @lightId);
        [Name("isSpecialLightDamaged")] public extern bool IsSpecialLightDamaged(double @specialLightId);
        [Name("isWheelBurst")] public extern bool IsWheelBurst(double @wheelId);
        [Name("isWheelDetached")] public extern bool IsWheelDetached(double @wheelId);
        [Name("isWheelOnFire")] public extern bool IsWheelOnFire(double @wheelId);
        [Name("isWindowDamaged")] public extern bool IsWindowDamaged(double @windowId);
        [Name("isWindowOpened")] public extern bool IsWindowOpened(double @windowId);
        [Name("repair")] public extern dynamic Repair();
        [Name("resetNetOwner")] public extern dynamic ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern dynamic ResetNetOwner();
        [Name("setAppearanceDataBase64")] public extern void SetAppearanceDataBase64(string @data);
        [Name("setArmoredWindowHealth")] public extern void SetArmoredWindowHealth(double @windowId, double @health);
        [Name("setArmoredWindowShootCount")] public extern void SetArmoredWindowShootCount(double @windowId, double @count);
        [Name("setBumperDamageLevel")] public extern void SetBumperDamageLevel(double @bumperId, double @level);
        [Name("setDamageStatusBase64")] public extern void SetDamageStatusBase64(string @data);
        [Name("setDimension")] public extern dynamic SetDimension(double @dimension);
        [Name("setDoorState")] public extern dynamic SetDoorState(double @door, double @state);
        [Name("setEngineOn")] public extern dynamic SetEngineOn(bool @on, bool @instantly, bool @disableAutoStart);
        [Name("setEngineOn")] public extern dynamic SetEngineOn(bool @on, bool @instantly);
        [Name("setEngineOn")] public extern dynamic SetEngineOn(bool @on);
        [Name("setExtra")] public extern dynamic SetExtra(double @extraId, bool @enabled);
        [Name("setGamestateDataBase64")] public extern void SetGamestateDataBase64(string @data);
        [Name("setHealthDataBase64")] public extern void SetHealthDataBase64(string @data);
        [Name("setLightDamaged")] public extern void SetLightDamaged(double @lightId, bool @damaged);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setMod")] public extern dynamic SetMod(double @modType, double @modIndex);
        [Name("setNetOwner")] public extern dynamic SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern dynamic SetNetOwner(Player @player);
        [Name("setPartBulletHoles")] public extern void SetPartBulletHoles(double @partId, double @count);
        [Name("setPartDamageLevel")] public extern void SetPartDamageLevel(double @partId, double @level);
        [Template("{this}.setPosition(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic SetPosition(object @pos, double @heading);
        [Template("{this}.setPosition(Program.RuntimeApi.csPlain({0}))")] public extern dynamic SetPosition(object @pos);
        [Name("setScriptDataBase64")] public extern void SetScriptDataBase64(string @data);
        [Name("setSearchLightTo")] public extern void SetSearchLightTo(Entity @entity, bool @state);
        [Name("setSpecialLightDamaged")] public extern void SetSpecialLightDamaged(double @specialLightId, bool @damaged);
        [Name("setStreamed")] public extern dynamic SetStreamed(bool @streamed);
        [Name("setStreamingDistance")] public extern dynamic SetStreamingDistance(double @distance);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
        [Name("setTimedExplosion")] public extern dynamic SetTimedExplosion(bool @state, Player @culprit, double @time);
        [Name("setTimedExplosion")] public extern dynamic SetTimedExplosion(bool @state, Player @culprit);
        [Name("setTimedExplosion")] public extern dynamic SetTimedExplosion(bool @state);
        [Name("setTrainCruiseSpeed")] public extern dynamic SetTrainCruiseSpeed(double @speed);
        [Template("{this}.setTrainEngineId(Program.RuntimeApi.csPlain({0}))")] public extern void SetTrainEngineId(object @vehicle);
        [Template("{this}.setTrainLinkedToBackwardId(Program.RuntimeApi.csPlain({0}))")] public extern void SetTrainLinkedToBackwardId(object @vehicle);
        [Template("{this}.setTrainLinkedToForwardId(Program.RuntimeApi.csPlain({0}))")] public extern void SetTrainLinkedToForwardId(object @vehicle);
        [Name("setTrainSpeed")] public extern dynamic SetTrainSpeed(double @speed);
        [Name("setWeaponCapacity")] public extern dynamic SetWeaponCapacity(double @weaponIndex, double @capacity);
        [Name("setWheelBurst")] public extern dynamic SetWheelBurst(double @wheelId, bool @state);
        [Name("setWheelCamber")] public extern void SetWheelCamber(double @wheel, double @value);
        [Name("setWheelDetached")] public extern dynamic SetWheelDetached(double @wheelId, bool @detached);
        [Name("setWheelHasTire")] public extern dynamic SetWheelHasTire(double @wheelId, bool @state);
        [Name("setWheelHealth")] public extern void SetWheelHealth(double @wheel, double @value);
        [Name("setWheelHeight")] public extern void SetWheelHeight(double @wheel, double @value);
        [Name("setWheelOnFire")] public extern void SetWheelOnFire(double @wheelId, bool @onFire);
        [Name("setWheelRimRadius")] public extern void SetWheelRimRadius(double @wheel, double @value);
        [Name("setWheelTrackWidth")] public extern void SetWheelTrackWidth(double @wheel, double @value);
        [Name("setWheelTyreRadius")] public extern void SetWheelTyreRadius(double @wheel, double @value);
        [Name("setWheelTyreWidth")] public extern void SetWheelTyreWidth(double @wheel, double @value);
        [Name("setWindowDamaged")] public extern dynamic SetWindowDamaged(double @windowId, bool @damaged);
        [Name("setWindowDamaged")] public extern dynamic SetWindowDamaged(double @windowId);
        [Name("setWindowOpened")] public extern dynamic SetWindowOpened(double @windowId, bool @state);
        [Name("toggleMod")] public extern dynamic ToggleMod(double @modType, bool @enabled);
    }

    [External, Name("Program.RuntimeApi.Object")]
    public class GameObject
    {
        private extern GameObject();
        [Template("{0}")] public static extern implicit operator BaseObject(GameObject value);
        [Template("{0}")] public static extern implicit operator WorldObject(GameObject value);
        [Template("{0}")] public static extern implicit operator Entity(GameObject value);
        [Name("all")] public static extern GameObject[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("attached")] public extern bool Attached { get; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isStaticEntity")] public extern bool IsStaticEntity { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("lodDistance")] public extern double LodDistance { get; set; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("rotation")] public extern Vector3 Rotation { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("streamed")] public extern bool Streamed { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; set; }
        [Name("textureVariation")] public extern double TextureVariation { get; set; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern GameObject GetByID(double @id);
        [Name("activatePhysics")] public extern void ActivatePhysics();
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), Program.RuntimeApi.csPlain({4}), {5}, {6})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, object @useSoftPinning, bool @collision, bool @fixedRotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent, double @boneIndex);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern dynamic Destroy();
        [Name("detach")] public extern dynamic Detach();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("placeOnGroundProperly")] public extern void PlaceOnGroundProperly();
        [Name("resetNetOwner")] public extern void ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern void ResetNetOwner();
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
    }

    [External, Name("Program.RuntimeApi.Ped")]
    public class Ped
    {
        private extern Ped();
        [Template("{0}")] public static extern implicit operator BaseObject(Ped value);
        [Template("{0}")] public static extern implicit operator WorldObject(Ped value);
        [Template("{0}")] public static extern implicit operator Entity(Ped value);
        [Template("({0} instanceof Program.RuntimeApi.Ped)")] public static extern bool HasInstance(object value);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("armour")] public extern double Armour { get; set; }
        [Name("attached")] public extern bool Attached { get; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; }
        [Name("bodyDepth")] public extern double BodyDepth { get; set; }
        [Name("bodyShape")] public extern double BodyShape { get; set; }
        [Name("bodyWidth")] public extern double BodyWidth { get; set; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("currentWeapon")] public extern double CurrentWeapon { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("health")] public extern double Health { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isStaticEntity")] public extern bool IsStaticEntity { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("maxHealth")] public extern double MaxHealth { get; set; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("rotation")] public extern Vector3 Rotation { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("streamed")] public extern bool Streamed { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; set; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), Program.RuntimeApi.csPlain({4}), {5}, {6})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, object @useSoftPinning, bool @collision, bool @fixedRotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent, double @boneIndex);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern dynamic Destroy();
        [Name("detach")] public extern dynamic Detach();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("resetNetOwner")] public extern void ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern void ResetNetOwner();
        [Template("{this}.setBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void SetBodyScale(object @size);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
    }

    [External, Name("Program.RuntimeApi.Player")]
    public class Player
    {
        private extern Player();
        [Template("{0}")] public static extern implicit operator BaseObject(Player value);
        [Template("{0}")] public static extern implicit operator WorldObject(Player value);
        [Template("{0}")] public static extern implicit operator Entity(Player value);
        [Name("all")] public static extern Player[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("admissionEpoch")] public extern string AdmissionEpoch { get; }
        [Name("aimPos")] public extern Vector3 AimPos { get; }
        [Name("ammo")] public extern double Ammo { get; }
        [Name("armour")] public extern double Armour { get; set; }
        [Name("attached")] public extern bool Attached { get; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; }
        [Name("authToken")] public extern string AuthToken { get; }
        [Name("bodyDepth")] public extern double BodyDepth { get; set; }
        [Name("bodyShape")] public extern double BodyShape { get; set; }
        [Name("bodyWidth")] public extern double BodyWidth { get; set; }
        [Name("cloudAuthResult")] public extern double CloudAuthResult { get; }
        [Name("cloudID")] public extern string CloudID { get; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("connected")] public extern bool Connected { get; }
        [Name("consoleAccess")] public extern dynamic ConsoleAccess { get; [Template("{this}.consoleAccess = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("currentAnimationDict")] public extern double CurrentAnimationDict { get; }
        [Name("currentAnimationName")] public extern double CurrentAnimationName { get; }
        [Name("currentInterior")] public extern double CurrentInterior { get; }
        [Name("currentWeapon")] public extern dynamic CurrentWeapon { get; [Template("{this}.currentWeapon = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("currentWeaponComponents")] public extern double[] CurrentWeaponComponents { get; }
        [Name("currentWeaponTintIndex")] public extern double CurrentWeaponTintIndex { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("discordID")] public extern string DiscordID { get; }
        public delegate void EmitCall(string @eventName, params object[] @args);
        public extern EmitCall Emit { [Template("Program.RuntimeApi.csSend({this}, 'emit')")] get; }
        public delegate void EmitRawCall(string @eventName, params object[] @args);
        public extern EmitRawCall EmitRaw { [Template("Program.RuntimeApi.csSend({this}, 'emitRaw')")] get; }
        public delegate dynamic EmitRpcCall(string @rpcName, params object[] @args);
        public extern EmitRpcCall EmitRpc { [Template("Program.RuntimeApi.csSend({this}, 'emitRpc')")] get; }
        public delegate void EmitUnreliableCall(string @eventName, params object[] @args);
        public extern EmitUnreliableCall EmitUnreliable { [Template("Program.RuntimeApi.csSend({this}, 'emitUnreliable')")] get; }
        [Name("entityAimingAt")] public extern dynamic EntityAimingAt { get; }
        [Name("entityAimOffset")] public extern Vector3 EntityAimOffset { get; }
        [Name("flashlightActive")] public extern bool FlashlightActive { get; }
        [Name("forwardSpeed")] public extern double ForwardSpeed { get; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("heading")] public extern double Heading { get; }
        [Name("headRot")] public extern Vector3 HeadRot { get; }
        [Name("health")] public extern double Health { get; set; }
        [Name("hwid3")] public extern string Hwid3 { get; }
        [Name("hwidExHash")] public extern string HwidExHash { get; }
        [Name("hwidHash")] public extern string HwidHash { get; }
        [Name("id")] public extern double Id { get; }
        [Name("invincible")] public extern bool Invincible { get; set; }
        [Name("ip")] public extern string Ip { get; }
        [Name("isAiming")] public extern bool IsAiming { get; }
        [Name("isCrouching")] public extern bool IsCrouching { get; }
        [Name("isDead")] public extern bool IsDead { get; }
        [Name("isEnteringVehicle")] public extern bool IsEnteringVehicle { get; }
        [Name("isFlashlightActive")] public extern bool IsFlashlightActive { get; }
        [Name("isInCover")] public extern bool IsInCover { get; }
        [Name("isInMelee")] public extern bool IsInMelee { get; }
        [Name("isInRagdoll")] public extern bool IsInRagdoll { get; }
        [Name("isInVehicle")] public extern bool IsInVehicle { get; }
        [Name("isInWater")] public extern bool IsInWater { get; }
        [Name("isJumping")] public extern bool IsJumping { get; }
        [Name("isLeavingVehicle")] public extern bool IsLeavingVehicle { get; }
        [Name("isOnFire")] public extern bool IsOnFire { get; }
        [Name("isOnLadder")] public extern bool IsOnLadder { get; }
        [Name("isOnVehicle")] public extern bool IsOnVehicle { get; }
        [Name("isParachuteFreeFall")] public extern bool IsParachuteFreeFall { get; }
        [Name("isParachuteOpen")] public extern bool IsParachuteOpen { get; }
        [Name("isParachuting")] public extern bool IsParachuting { get; }
        [Name("isPerformingMeleeAction")] public extern bool IsPerformingMeleeAction { get; }
        [Name("isReady")] public extern bool IsReady { get; }
        [Name("isReloading")] public extern bool IsReloading { get; }
        [Name("isShooting")] public extern bool IsShooting { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStealthy")] public extern bool IsStealthy { get; }
        [Name("isSuperJumpEnabled")] public extern bool IsSuperJumpEnabled { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("lastDamagedBodyPart")] public extern double LastDamagedBodyPart { get; set; }
        [Name("maxArmour")] public extern double MaxArmour { get; set; }
        [Name("maxHealth")] public extern double MaxHealth { get; set; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("moveSpeed")] public extern double MoveSpeed { get; }
        [Name("name")] public extern string Name { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; set; }
        [Name("p0RunID")] public extern string P0RunID { get; }
        [Name("ping")] public extern double Ping { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("probeSessionID")] public extern string ProbeSessionID { get; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("seat")] public extern double Seat { get; }
        [Name("sendNames")] public extern bool SendNames { get; set; }
        [Name("socialClubName")] public extern string SocialClubName { get; }
        [Name("socialID")] public extern string SocialID { get; }
        [Name("strafeSpeed")] public extern double StrafeSpeed { get; }
        [Name("streamed")] public extern bool Streamed { get; set; }
        [Name("streamedEntities")] public extern dynamic[] StreamedEntities { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; set; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("vehicle")] public extern VehicleRef Vehicle { get; }
        [Name("velocity")] public extern Vector3 Velocity { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("weapons")] public extern dynamic[] Weapons { get; }
        [Name("worldEpoch")] public extern string WorldEpoch { get; }
        [Name("getByID")] public static extern Player GetByID(double @id);
        [Name("getByName")] public static extern Player GetByName(string @name);
        [Name("getByRemoteID")] public static extern Player GetByRemoteID(double @id);
        [Template("{this}.addDecoration(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), {2})")] public extern void AddDecoration(object @collection, object @overlay, double @count);
        [Template("{this}.addDecoration(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern void AddDecoration(object @collection, object @overlay);
        [Template("{this}.addWeaponComponent(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern void AddWeaponComponent(object @weapon, object @component);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), Program.RuntimeApi.csPlain({4}), {5}, {6})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, object @useSoftPinning, bool @collision, bool @fixedRotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent, double @boneIndex);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent);
        [Name("clearBloodDamage")] public extern void ClearBloodDamage();
        [Name("clearClothes")] public extern void ClearClothes(double @component);
        [Name("clearDecorations")] public extern void ClearDecorations();
        [Name("clearProp")] public extern void ClearProp(double @component);
        [Name("clearTasks")] public extern void ClearTasks();
        [Name("deleteLocalMeta")] public extern bool DeleteLocalMeta(string @key);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("despawn")] public extern void Despawn();
        [Name("detach")] public extern dynamic Detach();
        [Template("{this}.getAmmo(Program.RuntimeApi.csPlain({0}))")] public extern double GetAmmo(object @ammoType);
        [Template("{this}.getAmmoFlags(Program.RuntimeApi.csPlain({0}))")] public extern dynamic GetAmmoFlags(object @ammoHash);
        [Template("{this}.getAmmoMax(Program.RuntimeApi.csPlain({0}))")] public extern double GetAmmoMax(object @ammoHash);
        [Template("{this}.getAmmoMax100(Program.RuntimeApi.csPlain({0}))")] public extern double GetAmmoMax100(object @ammoHash);
        [Template("{this}.getAmmoMax50(Program.RuntimeApi.csPlain({0}))")] public extern double GetAmmoMax50(object @ammoHash);
        [Template("{this}.getAmmoSpecialType(Program.RuntimeApi.csPlain({0}))")] public extern double GetAmmoSpecialType(object @ammoHash);
        [Name("getClothes")] public extern dynamic GetClothes(double @component);
        [Name("getDecorations")] public extern dynamic[] GetDecorations();
        [Name("getDlcClothes")] public extern dynamic GetDlcClothes(double @component);
        [Name("getDlcProp")] public extern dynamic GetDlcProp(double @component);
        [Name("getEyeColor")] public extern double GetEyeColor();
        [Name("getFaceFeatureScale")] public extern double GetFaceFeatureScale(double @index);
        [Name("getHairColor")] public extern double GetHairColor();
        [Name("getHairHighlightColor")] public extern double GetHairHighlightColor();
        [Name("getHeadBlendData")] public extern dynamic GetHeadBlendData();
        [Name("getHeadBlendPaletteColor")] public extern RGBA GetHeadBlendPaletteColor(double @paletteId);
        [Name("getHeadOverlay")] public extern dynamic GetHeadOverlay(double @overlayID);
        [Name("getLocalMeta")] public extern dynamic GetLocalMeta(string @key);
        [Name("getLocalMetaKeys")] public extern string[] GetLocalMetaKeys();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getProp")] public extern dynamic GetProp(double @component);
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Template("{this}.getWeaponAmmo(Program.RuntimeApi.csPlain({0}))")] public extern double GetWeaponAmmo(object @weapon);
        [Template("{this}.giveWeapon(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public extern void GiveWeapon(object @weapon, double @ammo, bool @equipNow);
        [Template("{this}.giveWeapon(Program.RuntimeApi.csPlain({0}), {1})")] public extern void GiveWeapon(object @weapon, double @ammo);
        [Template("{this}.giveWeapon(Program.RuntimeApi.csPlain({0}))")] public extern void GiveWeapon(object @weapon);
        [Name("hasLocalMeta")] public extern bool HasLocalMeta(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Template("{this}.hasWeapon(Program.RuntimeApi.csPlain({0}))")] public extern bool HasWeapon(object @weapon);
        [Template("{this}.hasWeaponComponent(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern bool HasWeaponComponent(object @weapon, object @component);
        [Template("{this}.isEntityInStreamRange(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityInStreamRange(object @entity);
        [Name("kick")] public extern void Kick(string @reason);
        [Name("kick")] public extern void Kick();
        [Template("{this}.playAmbientSpeech({0}, {1}, Program.RuntimeApi.csPlain({2}))")] public extern void PlayAmbientSpeech(string @speechName, string @speechParam, object @speechDictHash);
        [Name("playAmbientSpeech")] public extern void PlayAmbientSpeech(string @speechName, string @speechParam);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn, double @blendOut, double @duration, double @flag, double @playbackRate, bool @lockX, bool @lockY, bool @lockZ);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn, double @blendOut, double @duration, double @flag, double @playbackRate, bool @lockX, bool @lockY);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn, double @blendOut, double @duration, double @flag, double @playbackRate, bool @lockX);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn, double @blendOut, double @duration, double @flag, double @playbackRate);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn, double @blendOut, double @duration, double @flag);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn, double @blendOut, double @duration);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn, double @blendOut);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name, double @blendIn);
        [Name("playAnimation")] public extern void PlayAnimation(string @dict, string @name);
        [Name("playScenario")] public extern void PlayScenario(string @name);
        [Name("removeAllWeapons")] public extern void RemoveAllWeapons(bool @removeAllAmmo);
        [Name("removeAllWeapons")] public extern void RemoveAllWeapons();
        [Template("{this}.removeDecoration(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern void RemoveDecoration(object @collection, object @overlay);
        [Name("removeFaceFeature")] public extern bool RemoveFaceFeature(double @index);
        [Name("removeFromVehicle")] public extern void RemoveFromVehicle();
        [Name("removeHeadBlendData")] public extern void RemoveHeadBlendData();
        [Name("removeHeadBlendPaletteColor")] public extern void RemoveHeadBlendPaletteColor();
        [Name("removeHeadOverlay")] public extern bool RemoveHeadOverlay(double @overlayID);
        [Template("{this}.removeWeapon(Program.RuntimeApi.csPlain({0}))")] public extern void RemoveWeapon(object @weapon);
        [Template("{this}.removeWeaponComponent(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern void RemoveWeaponComponent(object @weapon, object @component);
        [Name("resetNetOwner")] public extern void ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern void ResetNetOwner();
        [Template("{this}.setAmmo(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetAmmo(object @ammoType, double @ammo);
        [Template("{this}.setAmmoFlags(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4})")] public extern void SetAmmoFlags(object @ammoHash, bool @infiniteAmmo, bool @addSmokeOnExplosion, bool @fuse, bool @fixedAfterExplosion);
        [Template("{this}.setAmmoMax(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetAmmoMax(object @ammoHash, double @amount);
        [Template("{this}.setAmmoMax100(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetAmmoMax100(object @ammoHash, double @amount);
        [Template("{this}.setAmmoMax50(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetAmmoMax50(object @ammoHash, double @amount);
        [Template("{this}.setAmmoSpecialType(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetAmmoSpecialType(object @ammoHash, double @specialType);
        [Template("{this}.setBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void SetBodyScale(object @size);
        [Name("setClothes")] public extern bool SetClothes(double @component, double @drawable, double @texture, double @palette);
        [Name("setClothes")] public extern bool SetClothes(double @component, double @drawable, double @texture);
        [Name("setClothes")] public extern bool SetClothes(double @component, double @drawable);
        [Name("setClothesByCollection")] public extern bool SetClothesByCollection(double @component, string @collection, double @drawable, double @texture, double @palette);
        [Name("setClothesByCollection")] public extern bool SetClothesByCollection(double @component, string @collection, double @drawable, double @texture);
        [Name("setClothesByCollection")] public extern bool SetClothesByCollection(double @component, string @collection, double @drawable);
        [Name("setDateTime")] public extern void SetDateTime(double @day, double @month, double @year, double @hour, double @minute, double @second);
        [Name("setDateTime")] public extern void SetDateTime(double @day, double @month, double @year, double @hour, double @minute);
        [Template("{this}.setDateTime(Program.RuntimeApi.csPlain({0}))")] public extern void SetDateTime(object @date);
        [Name("setDlcClothes")] public extern bool SetDlcClothes(double @dlc, double @component, double @drawable, double @texture, double @palette);
        [Name("setDlcClothes")] public extern bool SetDlcClothes(double @dlc, double @component, double @drawable, double @texture);
        [Name("setDlcClothes")] public extern bool SetDlcClothes(double @dlc, double @component, double @drawable);
        [Name("setDlcProp")] public extern bool SetDlcProp(double @dlc, double @component, double @drawable, double @texture);
        [Name("setDlcProp")] public extern bool SetDlcProp(double @dlc, double @component, double @drawable);
        [Name("setEyeColor")] public extern bool SetEyeColor(double @eyeColor);
        [Name("setFaceFeature")] public extern bool SetFaceFeature(double @index, double @scale);
        [Name("setHairColor")] public extern void SetHairColor(double @hairColor);
        [Name("setHairHighlightColor")] public extern void SetHairHighlightColor(double @hairHighlightColor);
        [Name("setHeadBlendData")] public extern void SetHeadBlendData(double @shapeFirstID, double @shapeSecondID, double @shapeThirdID, double @skinFirstID, double @skinSecondID, double @skinThirdID, double @shapeMix, double @skinMix, double @thirdMix);
        [Name("setHeadBlendPaletteColor")] public extern bool SetHeadBlendPaletteColor(double @paletteId, double @red, double @green, double @blue);
        [Name("setHeadOverlay")] public extern bool SetHeadOverlay(double @overlayID, double @index, double @opacity);
        [Name("setHeadOverlay")] public extern bool SetHeadOverlay(double @overlayID, double @index);
        [Name("setHeadOverlayColor")] public extern bool SetHeadOverlayColor(double @overlayID, double @colorType, double @colorIndex, double @secondColorIndex);
        [Name("setHeadOverlayColor")] public extern bool SetHeadOverlayColor(double @overlayID, double @colorType, double @colorIndex);
        [Name("setIntoVehicle")] public extern dynamic SetIntoVehicle(VehicleRef @vehicle, double @seat);
        [Name("setIntoVehicle")] public extern dynamic SetIntoVehicle(VehicleRef @vehicle);
        [Name("setIntoVehicleWhenReady")] public extern dynamic SetIntoVehicleWhenReady(NativeVehicle @vehicle, double @seat, double @timeoutMs);
        [Name("setIntoVehicleWhenReady")] public extern dynamic SetIntoVehicleWhenReady(NativeVehicle @vehicle, double @seat);
        [Name("setIntoVehicleWhenReady")] public extern dynamic SetIntoVehicleWhenReady(NativeVehicle @vehicle);
        [Template("{this}.setLocalMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetLocalMeta(string @key, object @value);
        [Template("{this}.setLocalMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetLocalMeta(object @values);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player);
        [Template("{this}.setPanelInfo(Program.RuntimeApi.csPlain({0}))")] public extern void SetPanelInfo(object @info);
        [Name("setProp")] public extern bool SetProp(double @component, double @drawable, double @texture);
        [Name("setProp")] public extern bool SetProp(double @component, double @drawable);
        [Name("setPropByCollection")] public extern bool SetPropByCollection(double @component, string @collection, double @drawable, double @texture, bool @attach);
        [Name("setPropByCollection")] public extern bool SetPropByCollection(double @component, string @collection, double @drawable, double @texture);
        [Name("setPropByCollection")] public extern bool SetPropByCollection(double @component, string @collection, double @drawable);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
        [Template("{this}.setWeaponAmmo(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetWeaponAmmo(object @weapon, double @ammo);
        [Template("{this}.setWeaponTintIndex(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetWeaponTintIndex(object @weapon, double @tintIndex);
        [Name("setWeather")] public extern void SetWeather(double @weatherType);
        [Template("{this}.spawn(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern void Spawn(object @pos, object @delay);
        [Template("{this}.spawn(Program.RuntimeApi.csPlain({0}))")] public extern void Spawn(object @pos);
        [Name("spawn")] public extern void Spawn(double @x, double @y, double @z, double @delay);
        [Name("spawn")] public extern void Spawn(double @x, double @y, double @z);
    }

    [External, Name("Program.RuntimeApi.PointBlip")]
    public class PointBlip
    {
        [Template("{0}")] public static extern implicit operator BaseObject(PointBlip value);
        [Template("{0}")] public static extern implicit operator WorldObject(PointBlip value);
        [Template("{0}")] public static extern implicit operator Blip(PointBlip value);
        public extern PointBlip(double @x, double @y, double @z, bool @global);
        public extern PointBlip(double @x, double @y, double @z);
        public extern PointBlip(object @pos, bool @global);
        public extern PointBlip(object @pos);
        [Name("all")] public static extern PointBlip[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; [Template("{this}.attachedTo = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("blipType")] public extern double BlipType { get; set; }
        [Name("bright")] public extern bool Bright { get; set; }
        [Name("category")] public extern double Category { get; set; }
        [Name("color")] public extern double Color { get; set; }
        [Name("crewIndicatorVisible")] public extern bool CrewIndicatorVisible { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("display")] public extern double Display { get; set; }
        [Name("flashes")] public extern bool Flashes { get; set; }
        [Name("flashesAlternate")] public extern bool FlashesAlternate { get; set; }
        [Name("flashInterval")] public extern double FlashInterval { get; set; }
        [Name("flashTimer")] public extern double FlashTimer { get; set; }
        [Name("friendIndicatorVisible")] public extern bool FriendIndicatorVisible { get; set; }
        [Name("gxtName")] public extern string GxtName { get; set; }
        [Name("heading")] public extern double Heading { get; set; }
        [Name("headingIndicatorVisible")] public extern bool HeadingIndicatorVisible { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("name")] public extern dynamic Name { get; [Template("{this}.name = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern RGBA RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("secondaryColor")] public extern RGBA SecondaryColor { get; set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("targets")] public extern Player[] Targets { get; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("width")] public extern dynamic Width { get; [Template("{this}.width = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("getByID")] public static extern PointBlip GetByID(double @id);
        [Name("addTarget")] public extern void AddTarget(Player @player);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("removeTarget")] public extern void RemoveTarget(Player @player);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Quaternion")]
    public class Quaternion
    {
        public extern Quaternion(double @x, double @y, double @z, double @w);
        public extern Quaternion(double @x, double @y, double @z);
        public extern Quaternion(double @x, double @y);
        public extern Quaternion(double @value);
        public extern Quaternion();
        public extern Quaternion(double[] @xyzw);
        public extern Quaternion(object @q);
        [Name("one")] public static extern Quaternion One { get; }
        [Name("zero")] public static extern Quaternion Zero { get; }
        [Name("w")] public extern double W { get; set; }
        [Name("x")] public extern double X { get; set; }
        [Name("y")] public extern double Y { get; set; }
        [Name("z")] public extern double Z { get; set; }
        [Name("fromArray")] public static extern Quaternion FromArray(double[] @values);
        [Name("toArray")] public extern dynamic ToArray();
        [Name("toFixed")] public extern Quaternion ToFixed(double @precision);
        [Name("toFixed")] public extern Quaternion ToFixed();
        [Name("toString")] public extern string ToString();
    }

    [External, Name("Program.RuntimeApi.RGBA")]
    public class RGBA
    {
        public extern RGBA(double @r, double @g, double @b, double @a);
        public extern RGBA(double @r, double @g, double @b);
        public extern RGBA(double @r, double @g);
        public extern RGBA(double @r);
        public extern RGBA();
        public extern RGBA(double[] @rgba);
        public extern RGBA(object @color);
        [Name("black")] public static extern RGBA Black { get; }
        [Name("blue")] public static extern RGBA Blue { get; }
        [Name("clear")] public static extern RGBA Clear { get; }
        [Name("green")] public static extern RGBA Green { get; }
        [Name("red")] public static extern RGBA Red { get; }
        [Name("white")] public static extern RGBA White { get; }
        [Name("a")] public extern double A { get; set; }
        [Name("b")] public extern double B { get; set; }
        [Name("g")] public extern double G { get; set; }
        [Name("r")] public extern double R { get; set; }
        [Name("fromInt")] public static extern RGBA FromInt(double @value);
        [Name("toARGB")] public extern RGBA ToARGB();
        [Name("toArray")] public extern dynamic ToArray();
        [Name("toBGRA")] public extern RGBA ToBGRA();
        [Name("toInt")] public extern double ToInt();
        [Name("toString")] public extern string ToString();
    }

    [External, Name("Program.RuntimeApi.RadiusBlip")]
    public class RadiusBlip
    {
        [Template("{0}")] public static extern implicit operator BaseObject(RadiusBlip value);
        [Template("{0}")] public static extern implicit operator WorldObject(RadiusBlip value);
        [Template("{0}")] public static extern implicit operator Blip(RadiusBlip value);
        public extern RadiusBlip(double @x, double @y, double @z, double @radius, bool @global);
        public extern RadiusBlip(double @x, double @y, double @z, double @radius);
        [Name("all")] public static extern RadiusBlip[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; [Template("{this}.attachedTo = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("blipType")] public extern double BlipType { get; set; }
        [Name("bright")] public extern bool Bright { get; set; }
        [Name("category")] public extern double Category { get; set; }
        [Name("color")] public extern double Color { get; set; }
        [Name("crewIndicatorVisible")] public extern bool CrewIndicatorVisible { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("display")] public extern double Display { get; set; }
        [Name("flashes")] public extern bool Flashes { get; set; }
        [Name("flashesAlternate")] public extern bool FlashesAlternate { get; set; }
        [Name("flashInterval")] public extern double FlashInterval { get; set; }
        [Name("flashTimer")] public extern double FlashTimer { get; set; }
        [Name("friendIndicatorVisible")] public extern bool FriendIndicatorVisible { get; set; }
        [Name("gxtName")] public extern string GxtName { get; set; }
        [Name("heading")] public extern double Heading { get; set; }
        [Name("headingIndicatorVisible")] public extern bool HeadingIndicatorVisible { get; set; }
        [Name("height")] public extern dynamic Height { get; [Template("{this}.height = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("name")] public extern dynamic Name { get; [Template("{this}.name = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("radius")] public extern dynamic Radius { get; [Template("{this}.radius = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern RGBA RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("secondaryColor")] public extern RGBA SecondaryColor { get; set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("targets")] public extern Player[] Targets { get; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("width")] public extern dynamic Width { get; [Template("{this}.width = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("getByID")] public static extern RadiusBlip GetByID(double @id);
        [Name("addTarget")] public extern void AddTarget(Player @player);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("removeTarget")] public extern void RemoveTarget(Player @player);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Resource")]
    public class Resource
    {
        private extern Resource();
        [Name("all")] public static extern Resource[] All { get; }
        [Name("current")] public static extern Resource Current { get; }
        [Name("config")] public extern dynamic Config { get; }
        [Name("dependants")] public extern string[] Dependants { get; }
        [Name("dependencies")] public extern string[] Dependencies { get; }
        [Name("exports")] public extern dynamic Exports { get; }
        [Name("isStarted")] public extern bool IsStarted { get; }
        [Name("main")] public extern string Main { get; }
        [Name("name")] public extern string Name { get; }
        [Name("optionalPermissions")] public extern double[] OptionalPermissions { get; }
        [Name("path")] public extern string Path { get; }
        [Name("requiredPermissions")] public extern double[] RequiredPermissions { get; }
        [Name("started")] public extern bool Started { get; }
        [Name("type")] public extern string Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern Resource Get(string @resourceName);
        [Name("getByName")] public static extern Resource GetByName(string @resourceName);
    }

    [External, Name("Program.RuntimeApi.TextLabel")]
    public class TextLabel
    {
        [Template("{0}")] public static extern implicit operator BaseObject(TextLabel value);
        [Template("{0}")] public static extern implicit operator WorldObject(TextLabel value);
        public extern TextLabel(object @options);
        public extern TextLabel();
        [Name("all")] public static extern TextLabel[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("color")] public extern RGBA Color { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("font")] public extern double Font { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("outline")] public extern bool Outline { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("text")] public extern string Text { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern TextLabel GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Utils.ConsoleCommand")]
    public class UtilsConsoleCommand
    {
        public extern UtilsConsoleCommand(string @name, Delegate @callback);
        [Name("name")] public extern string Name { get; set; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.EveryTick")]
    public class UtilsEveryTick
    {
        public extern UtilsEveryTick(Action @callback);
        [Name("id")] public extern double Id { get; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.Interval")]
    public class UtilsInterval
    {
        public extern UtilsInterval(Action @callback, double @milliseconds);
        [Name("id")] public extern double Id { get; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.NextTick")]
    public class UtilsNextTick
    {
        public extern UtilsNextTick(Action @callback);
        [Name("id")] public extern double Id { get; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.Timeout")]
    public class UtilsTimeout
    {
        public extern UtilsTimeout(Action @callback, double @milliseconds);
        [Name("id")] public extern double Id { get; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.Timer")]
    public class UtilsTimer
    {
        public extern UtilsTimer(Action @callback, double @milliseconds, bool @once);
        public extern UtilsTimer(Action @callback, double @milliseconds);
        [Name("id")] public extern double Id { get; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Vector2")]
    public class Vector2
    {
        public extern Vector2(double @x, double @y);
        public extern Vector2(double @value);
        public extern Vector2();
        public extern Vector2(double[] @xy);
        public extern Vector2(object @v);
        [Name("down")] public static extern Vector2 Down { get; }
        [Name("left")] public static extern Vector2 Left { get; }
        [Name("negativeInfinity")] public static extern Vector2 NegativeInfinity { get; }
        [Name("one")] public static extern Vector2 One { get; }
        [Name("positiveInfinity")] public static extern Vector2 PositiveInfinity { get; }
        [Name("right")] public static extern Vector2 Right { get; }
        [Name("up")] public static extern Vector2 Up { get; }
        [Name("zero")] public static extern Vector2 Zero { get; }
        [Name("length")] public extern double Length { get; }
        [Name("lengthSquared")] public extern double LengthSquared { get; }
        [Name("normalized")] public extern Vector2 Normalized { get; }
        [Name("x")] public extern double X { get; set; }
        [Name("y")] public extern double Y { get; set; }
        [Name("fromArray")] public static extern Vector2 FromArray(double[] @values);
        [Template("Program.RuntimeApi.Vector2.fromObject(Program.RuntimeApi.csPlain({0}))")] public static extern Vector2 FromObject(object @value);
        [Name("add")] public extern Vector2 Add(double @x, double @y);
        [Template("{this}.add(Program.RuntimeApi.csPlain({0}))")] public extern Vector2 Add(object @value);
        [Template("{this}.angleTo(Program.RuntimeApi.csPlain({0}))")] public extern double AngleTo(object @value);
        [Template("{this}.angleToDegrees(Program.RuntimeApi.csPlain({0}))")] public extern double AngleToDegrees(object @value);
        [Template("{this}.distanceTo(Program.RuntimeApi.csPlain({0}))")] public extern double DistanceTo(object @value);
        [Template("{this}.distanceToSquared(Program.RuntimeApi.csPlain({0}))")] public extern double DistanceToSquared(object @value);
        [Name("div")] public extern Vector2 Div(double @x, double @y);
        [Template("{this}.div(Program.RuntimeApi.csPlain({0}))")] public extern Vector2 Div(object @value);
        [Name("dot")] public extern double Dot(double @x, double @y);
        [Template("{this}.dot(Program.RuntimeApi.csPlain({0}))")] public extern double Dot(object @value);
        [Name("inverse")] public extern Vector2 Inverse();
        [Template("{this}.isInRange(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern bool IsInRange(object @value, object @range);
        [Name("isInRange")] public extern bool IsInRange(double @range, double @x, double @y);
        [Template("{this}.lerp(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern Vector2 Lerp(object @value, object @ratio);
        [Name("lerp")] public extern Vector2 Lerp(double @ratio, double @x, double @y);
        [Name("mul")] public extern Vector2 Mul(double @x, double @y);
        [Template("{this}.mul(Program.RuntimeApi.csPlain({0}))")] public extern Vector2 Mul(object @value);
        [Name("negative")] public extern Vector2 Negative();
        [Name("normalize")] public extern Vector2 Normalize();
        [Name("sub")] public extern Vector2 Sub(double @x, double @y);
        [Template("{this}.sub(Program.RuntimeApi.csPlain({0}))")] public extern Vector2 Sub(object @value);
        [Name("toArray")] public extern dynamic ToArray();
        [Name("toDegrees")] public extern Vector2 ToDegrees();
        [Name("toFixed")] public extern Vector2 ToFixed(double @precision);
        [Name("toFixed")] public extern Vector2 ToFixed();
        [Name("toRadians")] public extern Vector2 ToRadians();
        [Name("toString")] public extern string ToString();
    }

    [External, Name("Program.RuntimeApi.Vector3")]
    public class Vector3
    {
        public extern Vector3(double @x, double @y, double @z);
        public extern Vector3(double @x, double @y);
        public extern Vector3(double @value);
        public extern Vector3();
        public extern Vector3(double[] @xyz);
        public extern Vector3(object @v);
        [Name("back")] public static extern Vector3 Back { get; }
        [Name("down")] public static extern Vector3 Down { get; }
        [Name("forward")] public static extern Vector3 Forward { get; }
        [Name("left")] public static extern Vector3 Left { get; }
        [Name("negativeInfinity")] public static extern Vector3 NegativeInfinity { get; }
        [Name("one")] public static extern Vector3 One { get; }
        [Name("positiveInfinity")] public static extern Vector3 PositiveInfinity { get; }
        [Name("right")] public static extern Vector3 Right { get; }
        [Name("up")] public static extern Vector3 Up { get; }
        [Name("zero")] public static extern Vector3 Zero { get; }
        [Name("length")] public extern double Length { get; }
        [Name("lengthSquared")] public extern double LengthSquared { get; }
        [Name("normalized")] public extern Vector3 Normalized { get; }
        [Name("x")] public extern double X { get; set; }
        [Name("y")] public extern double Y { get; set; }
        [Name("z")] public extern double Z { get; set; }
        [Name("fromArray")] public static extern Vector3 FromArray(double[] @values);
        [Template("Program.RuntimeApi.Vector3.fromObject(Program.RuntimeApi.csPlain({0}))")] public static extern Vector3 FromObject(object @value);
        [Name("add")] public extern Vector3 Add(double @x, double @y, double @z);
        [Name("add")] public extern Vector3 Add(double @x, double @y);
        [Template("{this}.add(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Add(object @value);
        [Template("{this}.angleTo(Program.RuntimeApi.csPlain({0}))")] public extern double AngleTo(object @value);
        [Template("{this}.angleToDegrees(Program.RuntimeApi.csPlain({0}))")] public extern double AngleToDegrees(object @value);
        [Name("cross")] public extern Vector3 Cross(double @x, double @y, double @z);
        [Name("cross")] public extern Vector3 Cross(double @x, double @y);
        [Template("{this}.cross(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Cross(object @value);
        [Template("{this}.distanceTo(Program.RuntimeApi.csPlain({0}))")] public extern double DistanceTo(object @value);
        [Template("{this}.distanceToSquared(Program.RuntimeApi.csPlain({0}))")] public extern double DistanceToSquared(object @value);
        [Name("div")] public extern Vector3 Div(double @x, double @y, double @z);
        [Name("div")] public extern Vector3 Div(double @x, double @y);
        [Template("{this}.div(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Div(object @value);
        [Name("dot")] public extern double Dot(double @x, double @y, double @z);
        [Name("dot")] public extern double Dot(double @x, double @y);
        [Template("{this}.dot(Program.RuntimeApi.csPlain({0}))")] public extern double Dot(object @value);
        [Name("inverse")] public extern Vector3 Inverse();
        [Template("{this}.isInRange(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern bool IsInRange(object @value, object @range);
        [Name("isInRange")] public extern bool IsInRange(double @range, double @x, double @y, double @z);
        [Template("{this}.lerp(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern Vector3 Lerp(object @value, object @ratio);
        [Name("lerp")] public extern Vector3 Lerp(double @ratio, double @x, double @y, double @z);
        [Name("mul")] public extern Vector3 Mul(double @x, double @y, double @z);
        [Name("mul")] public extern Vector3 Mul(double @x, double @y);
        [Template("{this}.mul(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Mul(object @value);
        [Name("negative")] public extern Vector3 Negative();
        [Name("normalize")] public extern Vector3 Normalize();
        [Name("sub")] public extern Vector3 Sub(double @x, double @y, double @z);
        [Name("sub")] public extern Vector3 Sub(double @x, double @y);
        [Template("{this}.sub(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Sub(object @value);
        [Name("toArray")] public extern dynamic ToArray();
        [Name("toDegrees")] public extern Vector3 ToDegrees();
        [Name("toFixed")] public extern Vector3 ToFixed(double @precision);
        [Name("toFixed")] public extern Vector3 ToFixed();
        [Name("toRadians")] public extern Vector3 ToRadians();
        [Name("toString")] public extern string ToString();
    }

    [External, Name("Program.RuntimeApi.Vehicle")]
    public class Vehicle
    {
        private extern Vehicle();
        [Template("{0}")] public static extern implicit operator BaseObject(Vehicle value);
        [Template("{0}")] public static extern implicit operator WorldObject(Vehicle value);
        [Template("{0}")] public static extern implicit operator Entity(Vehicle value);
        [Template("{0}")] public static extern implicit operator VehicleRef(Vehicle value);
        [Template("({0} instanceof Program.RuntimeApi.Vehicle)")] public static extern bool HasInstance(object value);
        [Name("all")] public static extern VehicleRef[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("accelerationLevel")] public extern double AccelerationLevel { get; }
        [Name("activeRadioStation")] public extern double ActiveRadioStation { get; set; }
        [Name("attached")] public extern Vehicle Attached { get; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; }
        [Name("boatAnchorActive")] public extern bool BoatAnchorActive { get; set; }
        [Name("bodyAdditionalHealth")] public extern double BodyAdditionalHealth { get; set; }
        [Name("bodyHealth")] public extern double BodyHealth { get; set; }
        [Name("brakeLevel")] public extern double BrakeLevel { get; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("counterMeasureCount")] public extern double CounterMeasureCount { get; set; }
        [Name("customPrimaryColor")] public extern RGBA CustomPrimaryColor { get; set; }
        [Name("customSecondaryColor")] public extern RGBA CustomSecondaryColor { get; set; }
        [Name("customTires")] public extern bool CustomTires { get; set; }
        [Name("darkness")] public extern double Darkness { get; set; }
        [Name("dashboardColor")] public extern double DashboardColor { get; set; }
        [Name("daylightOn")] public extern bool DaylightOn { get; set; }
        [Name("destroyed")] public extern bool Destroyed { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("dirtLevel")] public extern double DirtLevel { get; set; }
        [Name("driftModeEnabled")] public extern bool DriftModeEnabled { get; set; }
        [Name("driver")] public extern Player Driver { get; }
        [Name("engineHealth")] public extern double EngineHealth { get; set; }
        [Name("engineOn")] public extern bool EngineOn { get; set; }
        [Name("flamethrowerActive")] public extern bool FlamethrowerActive { get; }
        [Name("frontWheels")] public extern double FrontWheels { get; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("gear")] public extern double Gear { get; }
        [Name("handbrakeActive")] public extern bool HandbrakeActive { get; set; }
        [Name("hasArmoredWindows")] public extern bool HasArmoredWindows { get; }
        [Name("hasTimedExplosion")] public extern bool HasTimedExplosion { get; }
        [Name("headlightColor")] public extern double HeadlightColor { get; set; }
        [Name("heliMainRotorHealth")] public extern double HeliMainRotorHealth { get; }
        [Name("heliTailRotorHealth")] public extern double HeliTailRotorHealth { get; }
        [Name("hornActive")] public extern bool HornActive { get; set; }
        [Name("hybridExtraActive")] public extern bool HybridExtraActive { get; set; }
        [Name("hybridExtraState")] public extern double HybridExtraState { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("indicatorLights")] public extern double IndicatorLights { get; set; }
        [Name("interiorColor")] public extern double InteriorColor { get; set; }
        [Name("isMissionTrain")] public extern bool IsMissionTrain { get; set; }
        [Name("isPrimaryColorRGB")] public extern bool IsPrimaryColorRGB { get; }
        [Name("isSecondaryColorRGB")] public extern bool IsSecondaryColorRGB { get; }
        [Name("isStaticEntity")] public extern bool IsStaticEntity { get; set; }
        [Name("isTrainCaboose")] public extern bool IsTrainCaboose { get; set; }
        [Name("isTrainEngine")] public extern bool IsTrainEngine { get; set; }
        [Name("kind")] public extern string Kind { get; }
        [Name("landingGearState")] public extern double LandingGearState { get; }
        [Name("lightsMultiplier")] public extern double LightsMultiplier { get; set; }
        [Name("lightState")] public extern double LightState { get; set; }
        [Name("livery")] public extern double Livery { get; set; }
        [Name("lockState")] public extern double LockState { get; set; }
        [Name("manualEngineControl")] public extern bool ManualEngineControl { get; set; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("modKit")] public extern double ModKit { get; set; }
        [Name("modKitsCount")] public extern double ModKitsCount { get; }
        [Name("neon")] public extern dynamic Neon { get; [Template("{this}.neon = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("neonColor")] public extern RGBA NeonColor { get; set; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("nightlightOn")] public extern bool NightlightOn { get; set; }
        [Name("numberPlateIndex")] public extern double NumberPlateIndex { get; set; }
        [Name("numberPlateText")] public extern string NumberPlateText { get; set; }
        [Name("passengers")] public extern dynamic Passengers { get; }
        [Name("pearlColor")] public extern double PearlColor { get; set; }
        [Name("petrolTankHealth")] public extern double PetrolTankHealth { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("primaryColor")] public extern double PrimaryColor { get; set; }
        [Name("quaternion")] public extern Quaternion Quaternion { get; set; }
        [Name("rearWheels")] public extern double RearWheels { get; }
        [Name("repairsCount")] public extern double RepairsCount { get; }
        [Name("rocketRefuelSpeed")] public extern double RocketRefuelSpeed { get; set; }
        [Name("roofClosed")] public extern bool RoofClosed { get; set; }
        [Name("roofLivery")] public extern double RoofLivery { get; set; }
        [Name("roofState")] public extern bool RoofState { get; set; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("rotation")] public extern Vector3 Rotation { get; set; }
        [Name("rpm")] public extern double Rpm { get; }
        [Name("scriptMaxSpeed")] public extern double ScriptMaxSpeed { get; set; }
        [Name("secondaryColor")] public extern double SecondaryColor { get; set; }
        [Name("sirenActive")] public extern bool SirenActive { get; set; }
        [Name("steeringAngle")] public extern double SteeringAngle { get; set; }
        [Name("streamed")] public extern bool Streamed { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; set; }
        [Name("timedExplosionCulprit")] public extern Player TimedExplosionCulprit { get; }
        [Name("timedExplosionTime")] public extern double TimedExplosionTime { get; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("tireSmokeColor")] public extern RGBA TireSmokeColor { get; set; }
        [Name("trainCarriageConfigIndex")] public extern double TrainCarriageConfigIndex { get; set; }
        [Name("trainConfigIndex")] public extern double TrainConfigIndex { get; set; }
        [Name("trainCruiseSpeed")] public extern double TrainCruiseSpeed { get; set; }
        [Name("trainDirection")] public extern bool TrainDirection { get; set; }
        [Name("trainDistanceFromEngine")] public extern double TrainDistanceFromEngine { get; set; }
        [Name("trainEngineId")] public extern Vehicle TrainEngineId { get; }
        [Name("trainForceDoorsOpen")] public extern bool TrainForceDoorsOpen { get; set; }
        [Name("trainLinkedToBackwardId")] public extern Vehicle TrainLinkedToBackwardId { get; }
        [Name("trainLinkedToForwardId")] public extern Vehicle TrainLinkedToForwardId { get; }
        [Name("trainPassengerCarriages")] public extern bool TrainPassengerCarriages { get; set; }
        [Name("trainRenderDerailed")] public extern bool TrainRenderDerailed { get; set; }
        [Name("trainTrackId")] public extern double TrainTrackId { get; set; }
        [Name("trainUnk1")] public extern bool TrainUnk1 { get; set; }
        [Name("trainUnk2")] public extern bool TrainUnk2 { get; set; }
        [Name("trainUnk3")] public extern bool TrainUnk3 { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("velocity")] public extern Vector3 Velocity { get; set; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("wheelColor")] public extern double WheelColor { get; set; }
        [Name("wheelsCount")] public extern double WheelsCount { get; }
        [Name("wheelType")] public extern double WheelType { get; set; }
        [Name("windowTint")] public extern double WindowTint { get; set; }
        [Name("getByID")] public static extern VehicleRef GetByID(double @id);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), Program.RuntimeApi.csPlain({4}), {5}, {6})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, object @useSoftPinning, bool @collision, bool @fixedRotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent, double @boneIndex);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern dynamic Destroy();
        [Name("detach")] public extern dynamic Detach();
        [Name("doesWheelHasTire")] public extern bool DoesWheelHasTire(double @index);
        [Name("getAppearanceDataBase64")] public extern string GetAppearanceDataBase64();
        [Name("getArmoredWindowHealth")] public extern double GetArmoredWindowHealth(double @index);
        [Name("getArmoredWindowShootCount")] public extern double GetArmoredWindowShootCount(double @index);
        [Name("getBumperDamageLevel")] public extern double GetBumperDamageLevel(double @index);
        [Name("getDamageStatusBase64")] public extern string GetDamageStatusBase64();
        [Name("getDoorState")] public extern double GetDoorState(double @door);
        [Name("getExtra")] public extern bool GetExtra(double @extraId);
        [Name("getGamestateDataBase64")] public extern string GetGamestateDataBase64();
        [Name("getHealthDataBase64")] public extern string GetHealthDataBase64();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getMod")] public extern double GetMod(double @slot);
        [Name("getModsCount")] public extern double GetModsCount(double @slot);
        [Name("getPartBulletHoles")] public extern double GetPartBulletHoles(double @index);
        [Name("getPartDamageLevel")] public extern double GetPartDamageLevel(double @index);
        [Name("getScriptDataBase64")] public extern string GetScriptDataBase64();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getWeaponCapacity")] public extern double GetWeaponCapacity(double @index);
        [Name("getWheelCamber")] public extern double GetWheelCamber(double @wheel);
        [Name("getWheelHealth")] public extern double GetWheelHealth(double @wheel);
        [Name("getWheelHeight")] public extern double GetWheelHeight(double @wheel);
        [Name("getWheelRimRadius")] public extern double GetWheelRimRadius(double @wheel);
        [Name("getWheelTrackWidth")] public extern double GetWheelTrackWidth(double @wheel);
        [Name("getWheelTyreRadius")] public extern double GetWheelTyreRadius(double @wheel);
        [Name("getWheelTyreWidth")] public extern double GetWheelTyreWidth(double @wheel);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("isLightDamaged")] public extern bool IsLightDamaged(double @index);
        [Name("isSpecialLightDamaged")] public extern bool IsSpecialLightDamaged(double @index);
        [Name("isToggleModOn")] public extern bool IsToggleModOn(double @slot);
        [Name("isWheelBurst")] public extern bool IsWheelBurst(double @wheel);
        [Name("isWheelDetached")] public extern bool IsWheelDetached(double @index);
        [Name("isWheelOnFire")] public extern bool IsWheelOnFire(double @index);
        [Name("isWindowDamaged")] public extern bool IsWindowDamaged(double @window);
        [Name("isWindowOpened")] public extern bool IsWindowOpened(double @window);
        [Name("repair")] public extern void Repair();
        [Name("resetNetOwner")] public extern void ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern void ResetNetOwner();
        [Name("setAppearanceDataBase64")] public extern void SetAppearanceDataBase64(string @data);
        [Name("setArmoredWindowHealth")] public extern void SetArmoredWindowHealth(double @index, double @value);
        [Name("setArmoredWindowShootCount")] public extern void SetArmoredWindowShootCount(double @index, double @value);
        [Name("setBumperDamageLevel")] public extern void SetBumperDamageLevel(double @index, double @value);
        [Name("setDamageStatusBase64")] public extern void SetDamageStatusBase64(string @data);
        [Template("{this}.setDoorState({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetDoorState(double @door, object @state);
        [Name("setExtra")] public extern void SetExtra(double @extraId, bool @enabled);
        [Name("setGamestateDataBase64")] public extern void SetGamestateDataBase64(string @data);
        [Name("setHealthDataBase64")] public extern void SetHealthDataBase64(string @data);
        [Name("setLightDamaged")] public extern void SetLightDamaged(double @index, bool @state);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setMod")] public extern void SetMod(double @slot, double @value);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player);
        [Name("setPartBulletHoles")] public extern void SetPartBulletHoles(double @index, double @value);
        [Name("setPartDamageLevel")] public extern void SetPartDamageLevel(double @index, double @value);
        [Name("setRearWheels")] public extern void SetRearWheels(double @wheelId);
        [Name("setScriptDataBase64")] public extern void SetScriptDataBase64(string @data);
        [Template("{this}.setSearchLightTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetSearchLightTo(object @entity, bool @state);
        [Name("setSpecialLightDamaged")] public extern void SetSpecialLightDamaged(double @index, bool @state);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
        [Name("setTimedExplosion")] public extern void SetTimedExplosion(bool @state, Player @culprit, double @time);
        [Name("setTimedExplosion")] public extern void SetTimedExplosion(bool @state, Player @culprit);
        [Name("setTimedExplosion")] public extern void SetTimedExplosion(bool @state);
        [Name("setTrainEngineId")] public extern void SetTrainEngineId(Vehicle @vehicle);
        [Name("setTrainLinkedToBackwardId")] public extern void SetTrainLinkedToBackwardId(Vehicle @vehicle);
        [Name("setTrainLinkedToForwardId")] public extern void SetTrainLinkedToForwardId(Vehicle @vehicle);
        [Name("setWeaponCapacity")] public extern void SetWeaponCapacity(double @index, double @value);
        [Name("setWheelBurst")] public extern void SetWheelBurst(double @wheel, bool @burst);
        [Name("setWheelBurst")] public extern void SetWheelBurst(double @wheel);
        [Name("setWheelCamber")] public extern void SetWheelCamber(double @wheel, double @value);
        [Name("setWheelDetached")] public extern void SetWheelDetached(double @index, bool @state);
        [Name("setWheelFixed")] public extern void SetWheelFixed(double @wheel);
        [Name("setWheelHasTire")] public extern void SetWheelHasTire(double @index, bool @state);
        [Name("setWheelHealth")] public extern void SetWheelHealth(double @wheel, double @value);
        [Name("setWheelHeight")] public extern void SetWheelHeight(double @wheel, double @value);
        [Name("setWheelOnFire")] public extern void SetWheelOnFire(double @index, bool @state);
        [Name("setWheelRimRadius")] public extern void SetWheelRimRadius(double @wheel, double @value);
        [Name("setWheels")] public extern void SetWheels(double @wheelType, double @wheelId);
        [Name("setWheelTrackWidth")] public extern void SetWheelTrackWidth(double @wheel, double @value);
        [Name("setWheelTyreRadius")] public extern void SetWheelTyreRadius(double @wheel, double @value);
        [Name("setWheelTyreWidth")] public extern void SetWheelTyreWidth(double @wheel, double @value);
        [Name("setWindowDamaged")] public extern void SetWindowDamaged(double @window, bool @damaged);
        [Name("setWindowDamaged")] public extern void SetWindowDamaged(double @window);
        [Name("setWindowOpened")] public extern void SetWindowOpened(double @window, bool @opened);
        [Name("setWindowOpened")] public extern void SetWindowOpened(double @window);
        [Name("toggleMod")] public extern void ToggleMod(double @slot, bool @enabled);
    }

    [External, Name("Program.RuntimeApi.VirtualEntity")]
    public class VirtualEntity
    {
        private extern VirtualEntity();
        [Template("{0}")] public static extern implicit operator BaseObject(VirtualEntity value);
        [Template("{0}")] public static extern implicit operator WorldObject(VirtualEntity value);
        [Template("{0}")] public static extern implicit operator Entity(VirtualEntity value);
        [Name("all")] public static extern VirtualEntity[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("attached")] public extern bool Attached { get; }
        [Name("attachedTo")] public extern dynamic AttachedTo { get; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("group")] public extern VirtualEntityGroup Group { get; }
        [Name("id")] public extern double Id { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("rotation")] public extern Vector3 Rotation { get; set; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern VirtualEntity GetByID(double @id);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), Program.RuntimeApi.csPlain({4}), {5}, {6})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, object @useSoftPinning, bool @collision, bool @fixedRotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset, object @rotation);
        [Template("{this}.attachTo({0}, {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(Entity @parent, double @boneIndex, object @offset);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent, double @boneIndex);
        [Name("attachTo")] public extern dynamic AttachTo(Entity @parent);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public extern bool DeleteStreamSyncedMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern bool DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("deleteSyncedMetaData")] public extern bool DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern dynamic Destroy();
        [Name("detach")] public extern dynamic Detach();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaDataKeys")] public extern string[] GetSyncedMetaDataKeys();
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("resetNetOwner")] public extern void ResetNetOwner(bool @disableMigration);
        [Name("resetNetOwner")] public extern void ResetNetOwner();
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player, bool @disableMigration);
        [Name("setNetOwner")] public extern void SetNetOwner(Player @player);
        [Template("{this}.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMeta(string @key, object @value);
        [Template("{this}.setStreamSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMeta(object @values);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Template("{this}.setStreamSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetStreamSyncedMetaData(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.setSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMetaData(string @key, object @value);
        [Template("{this}.setSyncedMetaData(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMetaData(object @values);
    }

    [External, Name("Program.RuntimeApi.VirtualEntityGroup")]
    public class VirtualEntityGroup
    {
        private extern VirtualEntityGroup();
        [Template("{0}")] public static extern implicit operator BaseObject(VirtualEntityGroup value);
        [Name("all")] public static extern VirtualEntityGroup[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("id")] public extern double Id { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("maxEntitiesInStream")] public extern double MaxEntitiesInStream { get; }
        [Name("maxStreamingDistance")] public extern double MaxStreamingDistance { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern VirtualEntityGroup GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern dynamic Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.VoiceChannel")]
    public class VoiceChannel
    {
        [Template("{0}")] public static extern implicit operator BaseObject(VoiceChannel value);
        public extern VoiceChannel(bool @isSpatial, double @maxDistance);
        public extern VoiceChannel(bool @isSpatial);
        public extern VoiceChannel();
        [Name("all")] public static extern VoiceChannel[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("filter")] public extern dynamic Filter { get; [Template("{this}.filter = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isSpatial")] public extern bool IsSpatial { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("maxDistance")] public extern double MaxDistance { get; }
        [Name("playerCount")] public extern double PlayerCount { get; }
        [Name("players")] public extern Player[] Players { get; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern VoiceChannel GetByID(double @id);
        [Template("{this}.addPlayer(Program.RuntimeApi.csPlain({0}))")] public extern void AddPlayer(object @player);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.hasPlayer(Program.RuntimeApi.csPlain({0}))")] public extern bool HasPlayer(object @player);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.isPlayerInChannel(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPlayerInChannel(object @player);
        [Template("{this}.isPlayerMuted(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPlayerMuted(object @player);
        [Template("{this}.mutePlayer(Program.RuntimeApi.csPlain({0}), {1})")] public extern void MutePlayer(object @player, bool @muted);
        [Template("{this}.mutePlayer(Program.RuntimeApi.csPlain({0}))")] public extern void MutePlayer(object @player);
        [Template("{this}.removePlayer(Program.RuntimeApi.csPlain({0}))")] public extern void RemovePlayer(object @player);
        [Template("{this}.setFilter(Program.RuntimeApi.csPlain({0}))")] public extern void SetFilter(object @filter);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
        [Template("{this}.unmutePlayer(Program.RuntimeApi.csPlain({0}))")] public extern void UnmutePlayer(object @player);
    }

    [External, Name("Program.RuntimeApi.WorldObject")]
    public class WorldObject
    {
        private extern WorldObject();
        [Template("{0}")] public static extern implicit operator BaseObject(WorldObject value);
        [Name("all")] public static extern WorldObject[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern WorldObject GetByID(double @type, double @id);
        [Name("getByID")] public static extern WorldObject GetByID(double @id);
        [Name("deleteMeta")] public extern bool DeleteMeta(string @key);
        [Name("deleteSyncedMeta")] public extern bool DeleteSyncedMeta(string @key);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Template("{this}.setSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetSyncedMeta(string @key, object @value);
        [Template("{this}.setSyncedMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetSyncedMeta(object @values);
    }

    [External, Name("Object")]
    public class VarionEventHandle
    {
        private extern VarionEventHandle();
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Object")]
    public class VehicleRef
    {
        private extern VehicleRef();
        [Template("{0}")] public static extern implicit operator BaseObject(VehicleRef value);
        [Template("{0}")] public static extern implicit operator WorldObject(VehicleRef value);
        [Template("{0}")] public static extern explicit operator Vehicle(VehicleRef value);
        [Name("driver")] public extern Player Driver { get; }
        [Name("hasArmoredWindows")] public extern bool HasArmoredWindows { get; }
        [Name("hasTimedExplosion")] public extern bool HasTimedExplosion { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isPrimaryColorRGB")] public extern bool IsPrimaryColorRGB { get; }
        [Name("isSecondaryColorRGB")] public extern bool IsSecondaryColorRGB { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("netOwnershipDisabled")] public extern bool NetOwnershipDisabled { get; }
        [Name("passengers")] public extern dynamic Passengers { get; }
        [Name("timedExplosionCulprit")] public extern Player TimedExplosionCulprit { get; }
        [Name("timedExplosionTime")] public extern double TimedExplosionTime { get; }
        [Name("timestamp")] public extern double Timestamp { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
    }

    [External]
    public static class Events
    {
        [Template("Program.RuntimeApi.on('anyResourceError', {0})")] public static extern VarionEventHandle OnAnyResourceError(Action<string> handler);
        [Template("Program.RuntimeApi.once('anyResourceError', {0})")] public static extern VarionEventHandle OnceAnyResourceError(Action<string> handler);
        [Template("Program.RuntimeApi.off('anyResourceError', {0})")] public static extern void OffAnyResourceError(Action<string> handler);
        [Template("Program.RuntimeApi.on('anyResourceStart', {0})")] public static extern VarionEventHandle OnAnyResourceStart(Action<string> handler);
        [Template("Program.RuntimeApi.once('anyResourceStart', {0})")] public static extern VarionEventHandle OnceAnyResourceStart(Action<string> handler);
        [Template("Program.RuntimeApi.off('anyResourceStart', {0})")] public static extern void OffAnyResourceStart(Action<string> handler);
        [Template("Program.RuntimeApi.on('anyResourceStop', {0})")] public static extern VarionEventHandle OnAnyResourceStop(Action<string> handler);
        [Template("Program.RuntimeApi.once('anyResourceStop', {0})")] public static extern VarionEventHandle OnceAnyResourceStop(Action<string> handler);
        [Template("Program.RuntimeApi.off('anyResourceStop', {0})")] public static extern void OffAnyResourceStop(Action<string> handler);
        [Template("Program.RuntimeApi.on('baseObjectCreate', {0})")] public static extern VarionEventHandle OnBaseObjectCreate(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('baseObjectCreate', {0})")] public static extern VarionEventHandle OnceBaseObjectCreate(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('baseObjectCreate', {0})")] public static extern void OffBaseObjectCreate(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('baseObjectRemove', {0})")] public static extern VarionEventHandle OnBaseObjectRemove(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('baseObjectRemove', {0})")] public static extern VarionEventHandle OnceBaseObjectRemove(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('baseObjectRemove', {0})")] public static extern void OffBaseObjectRemove(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('clientDeleteObject', {0})")] public static extern VarionEventHandle OnClientDeleteObject(Func<Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.on('clientDeleteObject', {0})")] public static extern VarionEventHandle OnClientDeleteObject(Action<Player, dynamic> handler);
        [Template("Program.RuntimeApi.once('clientDeleteObject', {0})")] public static extern VarionEventHandle OnceClientDeleteObject(Func<Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.once('clientDeleteObject', {0})")] public static extern VarionEventHandle OnceClientDeleteObject(Action<Player, dynamic> handler);
        [Template("Program.RuntimeApi.off('clientDeleteObject', {0})")] public static extern void OffClientDeleteObject(Func<Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.off('clientDeleteObject', {0})")] public static extern void OffClientDeleteObject(Action<Player, dynamic> handler);
        [Template("Program.RuntimeApi.on('clientRequestObject', {0})")] public static extern VarionEventHandle OnClientRequestObject(Func<Player, double, Vector3, bool> handler);
        [Template("Program.RuntimeApi.on('clientRequestObject', {0})")] public static extern VarionEventHandle OnClientRequestObject(Action<Player, double, Vector3> handler);
        [Template("Program.RuntimeApi.once('clientRequestObject', {0})")] public static extern VarionEventHandle OnceClientRequestObject(Func<Player, double, Vector3, bool> handler);
        [Template("Program.RuntimeApi.once('clientRequestObject', {0})")] public static extern VarionEventHandle OnceClientRequestObject(Action<Player, double, Vector3> handler);
        [Template("Program.RuntimeApi.off('clientRequestObject', {0})")] public static extern void OffClientRequestObject(Func<Player, double, Vector3, bool> handler);
        [Template("Program.RuntimeApi.off('clientRequestObject', {0})")] public static extern void OffClientRequestObject(Action<Player, double, Vector3> handler);
        [Template("Program.RuntimeApi.on('connectionQueueAdd', {0})")] public static extern VarionEventHandle OnConnectionQueueAdd(Action<ConnectionInfo> handler);
        [Template("Program.RuntimeApi.once('connectionQueueAdd', {0})")] public static extern VarionEventHandle OnceConnectionQueueAdd(Action<ConnectionInfo> handler);
        [Template("Program.RuntimeApi.off('connectionQueueAdd', {0})")] public static extern void OffConnectionQueueAdd(Action<ConnectionInfo> handler);
        [Template("Program.RuntimeApi.on('connectionQueueRemove', {0})")] public static extern VarionEventHandle OnConnectionQueueRemove(Action<ConnectionInfo> handler);
        [Template("Program.RuntimeApi.once('connectionQueueRemove', {0})")] public static extern VarionEventHandle OnceConnectionQueueRemove(Action<ConnectionInfo> handler);
        [Template("Program.RuntimeApi.off('connectionQueueRemove', {0})")] public static extern void OffConnectionQueueRemove(Action<ConnectionInfo> handler);
        [Template("Program.RuntimeApi.on('consoleCommand', Program.RuntimeApi.csRest({0}, 1))")] public static extern VarionEventHandle OnConsoleCommand(Action<string, string[]> handler);
        [Template("Program.RuntimeApi.once('consoleCommand', Program.RuntimeApi.csRest({0}, 1))")] public static extern VarionEventHandle OnceConsoleCommand(Action<string, string[]> handler);
        [Template("Program.RuntimeApi.off('consoleCommand', Program.RuntimeApi.csRest({0}, 1))")] public static extern void OffConsoleCommand(Action<string, string[]> handler);
        [Template("Program.RuntimeApi.on('entityCreating', {0})")] public static extern VarionEventHandle OnEntityCreating(Func<dynamic, bool> handler);
        [Template("Program.RuntimeApi.on('entityCreating', {0})")] public static extern VarionEventHandle OnEntityCreating(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('entityCreating', {0})")] public static extern VarionEventHandle OnceEntityCreating(Func<dynamic, bool> handler);
        [Template("Program.RuntimeApi.once('entityCreating', {0})")] public static extern VarionEventHandle OnceEntityCreating(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('entityCreating', {0})")] public static extern void OffEntityCreating(Func<dynamic, bool> handler);
        [Template("Program.RuntimeApi.off('entityCreating', {0})")] public static extern void OffEntityCreating(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('entityEnterColshape', {0})")] public static extern VarionEventHandle OnEntityEnterColshape(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('entityEnterColshape', {0})")] public static extern VarionEventHandle OnceEntityEnterColshape(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('entityEnterColshape', {0})")] public static extern void OffEntityEnterColshape(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('entityLeaveColshape', {0})")] public static extern VarionEventHandle OnEntityLeaveColshape(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('entityLeaveColshape', {0})")] public static extern VarionEventHandle OnceEntityLeaveColshape(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('entityLeaveColshape', {0})")] public static extern void OffEntityLeaveColshape(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('entityModelMissing', {0})")] public static extern VarionEventHandle OnEntityModelMissing(Action<dynamic, Player, double, string> handler);
        [Template("Program.RuntimeApi.once('entityModelMissing', {0})")] public static extern VarionEventHandle OnceEntityModelMissing(Action<dynamic, Player, double, string> handler);
        [Template("Program.RuntimeApi.off('entityModelMissing', {0})")] public static extern void OffEntityModelMissing(Action<dynamic, Player, double, string> handler);
        [Template("Program.RuntimeApi.on('entityStreamIn', {0})")] public static extern VarionEventHandle OnEntityStreamIn(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.once('entityStreamIn', {0})")] public static extern VarionEventHandle OnceEntityStreamIn(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.off('entityStreamIn', {0})")] public static extern void OffEntityStreamIn(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.on('entityStreamOut', {0})")] public static extern VarionEventHandle OnEntityStreamOut(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.once('entityStreamOut', {0})")] public static extern VarionEventHandle OnceEntityStreamOut(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.off('entityStreamOut', {0})")] public static extern void OffEntityStreamOut(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.on('explosion', {0})")] public static extern VarionEventHandle OnExplosion(Func<Player, double, Vector3, double, dynamic, bool> handler);
        [Template("Program.RuntimeApi.on('explosion', {0})")] public static extern VarionEventHandle OnExplosion(Action<Player, double, Vector3, double, dynamic> handler);
        [Template("Program.RuntimeApi.once('explosion', {0})")] public static extern VarionEventHandle OnceExplosion(Func<Player, double, Vector3, double, dynamic, bool> handler);
        [Template("Program.RuntimeApi.once('explosion', {0})")] public static extern VarionEventHandle OnceExplosion(Action<Player, double, Vector3, double, dynamic> handler);
        [Template("Program.RuntimeApi.off('explosion', {0})")] public static extern void OffExplosion(Func<Player, double, Vector3, double, dynamic, bool> handler);
        [Template("Program.RuntimeApi.off('explosion', {0})")] public static extern void OffExplosion(Action<Player, double, Vector3, double, dynamic> handler);
        [Template("Program.RuntimeApi.on('givePedScriptedTask', {0})")] public static extern VarionEventHandle OnGivePedScriptedTask(Func<Player, dynamic, double, bool> handler);
        [Template("Program.RuntimeApi.on('givePedScriptedTask', {0})")] public static extern VarionEventHandle OnGivePedScriptedTask(Action<Player, dynamic, double> handler);
        [Template("Program.RuntimeApi.once('givePedScriptedTask', {0})")] public static extern VarionEventHandle OnceGivePedScriptedTask(Func<Player, dynamic, double, bool> handler);
        [Template("Program.RuntimeApi.once('givePedScriptedTask', {0})")] public static extern VarionEventHandle OnceGivePedScriptedTask(Action<Player, dynamic, double> handler);
        [Template("Program.RuntimeApi.off('givePedScriptedTask', {0})")] public static extern void OffGivePedScriptedTask(Func<Player, dynamic, double, bool> handler);
        [Template("Program.RuntimeApi.off('givePedScriptedTask', {0})")] public static extern void OffGivePedScriptedTask(Action<Player, dynamic, double> handler);
        [Template("Program.RuntimeApi.on('globalMetaChange', {0})")] public static extern VarionEventHandle OnGlobalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('globalMetaChange', {0})")] public static extern VarionEventHandle OnceGlobalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('globalMetaChange', {0})")] public static extern void OffGlobalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('globalSyncedMetaChange', {0})")] public static extern VarionEventHandle OnGlobalSyncedMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('globalSyncedMetaChange', {0})")] public static extern VarionEventHandle OnceGlobalSyncedMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('globalSyncedMetaChange', {0})")] public static extern void OffGlobalSyncedMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('localMetaChange', {0})")] public static extern VarionEventHandle OnLocalMetaChange(Action<Player, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('localMetaChange', {0})")] public static extern VarionEventHandle OnceLocalMetaChange(Action<Player, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('localMetaChange', {0})")] public static extern void OffLocalMetaChange(Action<Player, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('metaChange', {0})")] public static extern VarionEventHandle OnMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('metaChange', {0})")] public static extern VarionEventHandle OnceMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('metaChange', {0})")] public static extern void OffMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('nativeVehicleCreated', {0})")] public static extern VarionEventHandle OnNativeVehicleCreated(Action<NativeVehicle> handler);
        [Template("Program.RuntimeApi.once('nativeVehicleCreated', {0})")] public static extern VarionEventHandle OnceNativeVehicleCreated(Action<NativeVehicle> handler);
        [Template("Program.RuntimeApi.off('nativeVehicleCreated', {0})")] public static extern void OffNativeVehicleCreated(Action<NativeVehicle> handler);
        [Template("Program.RuntimeApi.on('nativeVehicleOwnerChanged', {0})")] public static extern VarionEventHandle OnNativeVehicleOwnerChanged(Action<NativeVehicle, Player, Player> handler);
        [Template("Program.RuntimeApi.once('nativeVehicleOwnerChanged', {0})")] public static extern VarionEventHandle OnceNativeVehicleOwnerChanged(Action<NativeVehicle, Player, Player> handler);
        [Template("Program.RuntimeApi.off('nativeVehicleOwnerChanged', {0})")] public static extern void OffNativeVehicleOwnerChanged(Action<NativeVehicle, Player, Player> handler);
        [Template("Program.RuntimeApi.on('nativeVehicleRemoved', {0})")] public static extern VarionEventHandle OnNativeVehicleRemoved(Action<NativeVehicle> handler);
        [Template("Program.RuntimeApi.once('nativeVehicleRemoved', {0})")] public static extern VarionEventHandle OnceNativeVehicleRemoved(Action<NativeVehicle> handler);
        [Template("Program.RuntimeApi.off('nativeVehicleRemoved', {0})")] public static extern void OffNativeVehicleRemoved(Action<NativeVehicle> handler);
        [Template("Program.RuntimeApi.on('netOwnerChange', {0})")] public static extern VarionEventHandle OnNetOwnerChange(Action<dynamic, Player, Player> handler);
        [Template("Program.RuntimeApi.once('netOwnerChange', {0})")] public static extern VarionEventHandle OnceNetOwnerChange(Action<dynamic, Player, Player> handler);
        [Template("Program.RuntimeApi.off('netOwnerChange', {0})")] public static extern void OffNetOwnerChange(Action<dynamic, Player, Player> handler);
        [Template("Program.RuntimeApi.on('pedDamage', {0})")] public static extern VarionEventHandle OnPedDamage(Action<Ped, Player, double, double, double> handler);
        [Template("Program.RuntimeApi.once('pedDamage', {0})")] public static extern VarionEventHandle OncePedDamage(Action<Ped, Player, double, double, double> handler);
        [Template("Program.RuntimeApi.off('pedDamage', {0})")] public static extern void OffPedDamage(Action<Ped, Player, double, double, double> handler);
        [Template("Program.RuntimeApi.on('pedDeath', {0})")] public static extern VarionEventHandle OnPedDeath(Action<Ped, Player, double> handler);
        [Template("Program.RuntimeApi.once('pedDeath', {0})")] public static extern VarionEventHandle OncePedDeath(Action<Ped, Player, double> handler);
        [Template("Program.RuntimeApi.off('pedDeath', {0})")] public static extern void OffPedDeath(Action<Ped, Player, double> handler);
        [Template("Program.RuntimeApi.on('pedHeal', {0})")] public static extern VarionEventHandle OnPedHeal(Action<Ped, double, double, double, double> handler);
        [Template("Program.RuntimeApi.once('pedHeal', {0})")] public static extern VarionEventHandle OncePedHeal(Action<Ped, double, double, double, double> handler);
        [Template("Program.RuntimeApi.off('pedHeal', {0})")] public static extern void OffPedHeal(Action<Ped, double, double, double, double> handler);
        [Template("Program.RuntimeApi.on('playerAnimationChange', {0})")] public static extern VarionEventHandle OnPlayerAnimationChange(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.once('playerAnimationChange', {0})")] public static extern VarionEventHandle OncePlayerAnimationChange(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.off('playerAnimationChange', {0})")] public static extern void OffPlayerAnimationChange(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.on('playerChangedNativeVehicleSeat', {0})")] public static extern VarionEventHandle OnPlayerChangedNativeVehicleSeat(Action<Player, NativeVehicle, double, double> handler);
        [Template("Program.RuntimeApi.once('playerChangedNativeVehicleSeat', {0})")] public static extern VarionEventHandle OncePlayerChangedNativeVehicleSeat(Action<Player, NativeVehicle, double, double> handler);
        [Template("Program.RuntimeApi.off('playerChangedNativeVehicleSeat', {0})")] public static extern void OffPlayerChangedNativeVehicleSeat(Action<Player, NativeVehicle, double, double> handler);
        [Template("Program.RuntimeApi.on('playerChangedVehicleSeat', {0})")] public static extern VarionEventHandle OnPlayerChangedVehicleSeat(Action<Player, VehicleRef, double, double> handler);
        [Template("Program.RuntimeApi.once('playerChangedVehicleSeat', {0})")] public static extern VarionEventHandle OncePlayerChangedVehicleSeat(Action<Player, VehicleRef, double, double> handler);
        [Template("Program.RuntimeApi.off('playerChangedVehicleSeat', {0})")] public static extern void OffPlayerChangedVehicleSeat(Action<Player, VehicleRef, double, double> handler);
        [Template("Program.RuntimeApi.on('playerChangeVehicleSeat', {0})")] public static extern VarionEventHandle OnPlayerChangeVehicleSeat(Action<Player, double, double, double> handler);
        [Template("Program.RuntimeApi.once('playerChangeVehicleSeat', {0})")] public static extern VarionEventHandle OncePlayerChangeVehicleSeat(Action<Player, double, double, double> handler);
        [Template("Program.RuntimeApi.off('playerChangeVehicleSeat', {0})")] public static extern void OffPlayerChangeVehicleSeat(Action<Player, double, double, double> handler);
        [Template("Program.RuntimeApi.on('playerConnect', {0})")] public static extern VarionEventHandle OnPlayerConnect(Action<Player, string> handler);
        [Template("Program.RuntimeApi.once('playerConnect', {0})")] public static extern VarionEventHandle OncePlayerConnect(Action<Player, string> handler);
        [Template("Program.RuntimeApi.off('playerConnect', {0})")] public static extern void OffPlayerConnect(Action<Player, string> handler);
        [Template("Program.RuntimeApi.on('playerConnectDenied', {0})")] public static extern VarionEventHandle OnPlayerConnectDenied(Action<double, string, string, string, bool, string, double, string, string> handler);
        [Template("Program.RuntimeApi.once('playerConnectDenied', {0})")] public static extern VarionEventHandle OncePlayerConnectDenied(Action<double, string, string, string, bool, string, double, string, string> handler);
        [Template("Program.RuntimeApi.off('playerConnectDenied', {0})")] public static extern void OffPlayerConnectDenied(Action<double, string, string, string, bool, string, double, string, string> handler);
        [Template("Program.RuntimeApi.on('playerDamage', {0})")] public static extern VarionEventHandle OnPlayerDamage(Action<Player, Player, double, double, double> handler);
        [Template("Program.RuntimeApi.once('playerDamage', {0})")] public static extern VarionEventHandle OncePlayerDamage(Action<Player, Player, double, double, double> handler);
        [Template("Program.RuntimeApi.off('playerDamage', {0})")] public static extern void OffPlayerDamage(Action<Player, Player, double, double, double> handler);
        [Template("Program.RuntimeApi.on('playerDeath', {0})")] public static extern VarionEventHandle OnPlayerDeath(Action<Player, Player, double> handler);
        [Template("Program.RuntimeApi.once('playerDeath', {0})")] public static extern VarionEventHandle OncePlayerDeath(Action<Player, Player, double> handler);
        [Template("Program.RuntimeApi.off('playerDeath', {0})")] public static extern void OffPlayerDeath(Action<Player, Player, double> handler);
        [Template("Program.RuntimeApi.on('playerDimensionChange', {0})")] public static extern VarionEventHandle OnPlayerDimensionChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('playerDimensionChange', {0})")] public static extern VarionEventHandle OncePlayerDimensionChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('playerDimensionChange', {0})")] public static extern void OffPlayerDimensionChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('playerDisconnect', {0})")] public static extern VarionEventHandle OnPlayerDisconnect(Action<Player, string> handler);
        [Template("Program.RuntimeApi.once('playerDisconnect', {0})")] public static extern VarionEventHandle OncePlayerDisconnect(Action<Player, string> handler);
        [Template("Program.RuntimeApi.off('playerDisconnect', {0})")] public static extern void OffPlayerDisconnect(Action<Player, string> handler);
        [Template("Program.RuntimeApi.on('playerEnteredNativeVehicle', {0})")] public static extern VarionEventHandle OnPlayerEnteredNativeVehicle(Action<Player, NativeVehicle, double> handler);
        [Template("Program.RuntimeApi.once('playerEnteredNativeVehicle', {0})")] public static extern VarionEventHandle OncePlayerEnteredNativeVehicle(Action<Player, NativeVehicle, double> handler);
        [Template("Program.RuntimeApi.off('playerEnteredNativeVehicle', {0})")] public static extern void OffPlayerEnteredNativeVehicle(Action<Player, NativeVehicle, double> handler);
        [Template("Program.RuntimeApi.on('playerEnteredVehicle', {0})")] public static extern VarionEventHandle OnPlayerEnteredVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.once('playerEnteredVehicle', {0})")] public static extern VarionEventHandle OncePlayerEnteredVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.off('playerEnteredVehicle', {0})")] public static extern void OffPlayerEnteredVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.on('playerEnteringVehicle', {0})")] public static extern VarionEventHandle OnPlayerEnteringVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.once('playerEnteringVehicle', {0})")] public static extern VarionEventHandle OncePlayerEnteringVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.off('playerEnteringVehicle', {0})")] public static extern void OffPlayerEnteringVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.on('playerEnterVehicle', {0})")] public static extern VarionEventHandle OnPlayerEnterVehicle(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('playerEnterVehicle', {0})")] public static extern VarionEventHandle OncePlayerEnterVehicle(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('playerEnterVehicle', {0})")] public static extern void OffPlayerEnterVehicle(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('playerHeal', {0})")] public static extern VarionEventHandle OnPlayerHeal(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.once('playerHeal', {0})")] public static extern VarionEventHandle OncePlayerHeal(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.off('playerHeal', {0})")] public static extern void OffPlayerHeal(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.on('playerInteriorChange', {0})")] public static extern VarionEventHandle OnPlayerInteriorChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('playerInteriorChange', {0})")] public static extern VarionEventHandle OncePlayerInteriorChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('playerInteriorChange', {0})")] public static extern void OffPlayerInteriorChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('playerLeaveVehicle', {0})")] public static extern VarionEventHandle OnPlayerLeaveVehicle(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('playerLeaveVehicle', {0})")] public static extern VarionEventHandle OncePlayerLeaveVehicle(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('playerLeaveVehicle', {0})")] public static extern void OffPlayerLeaveVehicle(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('playerLeavingVehicle', {0})")] public static extern VarionEventHandle OnPlayerLeavingVehicle(Action<Player, Vehicle, double> handler);
        [Template("Program.RuntimeApi.once('playerLeavingVehicle', {0})")] public static extern VarionEventHandle OncePlayerLeavingVehicle(Action<Player, Vehicle, double> handler);
        [Template("Program.RuntimeApi.off('playerLeavingVehicle', {0})")] public static extern void OffPlayerLeavingVehicle(Action<Player, Vehicle, double> handler);
        [Template("Program.RuntimeApi.on('playerLeftNativeVehicle', {0})")] public static extern VarionEventHandle OnPlayerLeftNativeVehicle(Action<Player, NativeVehicle, double> handler);
        [Template("Program.RuntimeApi.once('playerLeftNativeVehicle', {0})")] public static extern VarionEventHandle OncePlayerLeftNativeVehicle(Action<Player, NativeVehicle, double> handler);
        [Template("Program.RuntimeApi.off('playerLeftNativeVehicle', {0})")] public static extern void OffPlayerLeftNativeVehicle(Action<Player, NativeVehicle, double> handler);
        [Template("Program.RuntimeApi.on('playerLeftVehicle', {0})")] public static extern VarionEventHandle OnPlayerLeftVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.once('playerLeftVehicle', {0})")] public static extern VarionEventHandle OncePlayerLeftVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.off('playerLeftVehicle', {0})")] public static extern void OffPlayerLeftVehicle(Action<Player, VehicleRef, double> handler);
        [Template("Program.RuntimeApi.on('playerReady', {0})")] public static extern VarionEventHandle OnPlayerReady(Action<Player> handler);
        [Template("Program.RuntimeApi.once('playerReady', {0})")] public static extern VarionEventHandle OncePlayerReady(Action<Player> handler);
        [Template("Program.RuntimeApi.off('playerReady', {0})")] public static extern void OffPlayerReady(Action<Player> handler);
        [Template("Program.RuntimeApi.on('playerRequestControl', {0})")] public static extern VarionEventHandle OnPlayerRequestControl(Func<Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.on('playerRequestControl', {0})")] public static extern VarionEventHandle OnPlayerRequestControl(Action<Player, dynamic> handler);
        [Template("Program.RuntimeApi.once('playerRequestControl', {0})")] public static extern VarionEventHandle OncePlayerRequestControl(Func<Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.once('playerRequestControl', {0})")] public static extern VarionEventHandle OncePlayerRequestControl(Action<Player, dynamic> handler);
        [Template("Program.RuntimeApi.off('playerRequestControl', {0})")] public static extern void OffPlayerRequestControl(Func<Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.off('playerRequestControl', {0})")] public static extern void OffPlayerRequestControl(Action<Player, dynamic> handler);
        [Template("Program.RuntimeApi.on('playerSpawn', {0})")] public static extern VarionEventHandle OnPlayerSpawn(Action<Player> handler);
        [Template("Program.RuntimeApi.once('playerSpawn', {0})")] public static extern VarionEventHandle OncePlayerSpawn(Action<Player> handler);
        [Template("Program.RuntimeApi.off('playerSpawn', {0})")] public static extern void OffPlayerSpawn(Action<Player> handler);
        [Template("Program.RuntimeApi.on('playerWeaponChange', {0})")] public static extern VarionEventHandle OnPlayerWeaponChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('playerWeaponChange', {0})")] public static extern VarionEventHandle OncePlayerWeaponChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('playerWeaponChange', {0})")] public static extern void OffPlayerWeaponChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('removeEntity', {0})")] public static extern VarionEventHandle OnRemoveEntity(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('removeEntity', {0})")] public static extern VarionEventHandle OnceRemoveEntity(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('removeEntity', {0})")] public static extern void OffRemoveEntity(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('requestSyncedScene', {0})")] public static extern VarionEventHandle OnRequestSyncedScene(Func<Player, double, bool> handler);
        [Template("Program.RuntimeApi.on('requestSyncedScene', {0})")] public static extern VarionEventHandle OnRequestSyncedScene(Action<Player, double> handler);
        [Template("Program.RuntimeApi.once('requestSyncedScene', {0})")] public static extern VarionEventHandle OnceRequestSyncedScene(Func<Player, double, bool> handler);
        [Template("Program.RuntimeApi.once('requestSyncedScene', {0})")] public static extern VarionEventHandle OnceRequestSyncedScene(Action<Player, double> handler);
        [Template("Program.RuntimeApi.off('requestSyncedScene', {0})")] public static extern void OffRequestSyncedScene(Func<Player, double, bool> handler);
        [Template("Program.RuntimeApi.off('requestSyncedScene', {0})")] public static extern void OffRequestSyncedScene(Action<Player, double> handler);
        [Template("Program.RuntimeApi.on('resourceError', {0})")] public static extern VarionEventHandle OnResourceError(Action<dynamic, string, double, string> handler);
        [Template("Program.RuntimeApi.once('resourceError', {0})")] public static extern VarionEventHandle OnceResourceError(Action<dynamic, string, double, string> handler);
        [Template("Program.RuntimeApi.off('resourceError', {0})")] public static extern void OffResourceError(Action<dynamic, string, double, string> handler);
        [Template("Program.RuntimeApi.on('resourceStart', {0})")] public static extern VarionEventHandle OnResourceStart(Action<bool> handler);
        [Template("Program.RuntimeApi.once('resourceStart', {0})")] public static extern VarionEventHandle OnceResourceStart(Action<bool> handler);
        [Template("Program.RuntimeApi.off('resourceStart', {0})")] public static extern void OffResourceStart(Action<bool> handler);
        [Template("Program.RuntimeApi.on('resourceStop', {0})")] public static extern VarionEventHandle OnResourceStop(Action handler);
        [Template("Program.RuntimeApi.once('resourceStop', {0})")] public static extern VarionEventHandle OnceResourceStop(Action handler);
        [Template("Program.RuntimeApi.off('resourceStop', {0})")] public static extern void OffResourceStop(Action handler);
        [Template("Program.RuntimeApi.on('serverStarted', {0})")] public static extern VarionEventHandle OnServerStarted(Action handler);
        [Template("Program.RuntimeApi.once('serverStarted', {0})")] public static extern VarionEventHandle OnceServerStarted(Action handler);
        [Template("Program.RuntimeApi.off('serverStarted', {0})")] public static extern void OffServerStarted(Action handler);
        [Template("Program.RuntimeApi.on('startFire', {0})")] public static extern VarionEventHandle OnStartFire(Func<Player, dynamic[], bool> handler);
        [Template("Program.RuntimeApi.on('startFire', {0})")] public static extern VarionEventHandle OnStartFire(Action<Player, dynamic[]> handler);
        [Template("Program.RuntimeApi.once('startFire', {0})")] public static extern VarionEventHandle OnceStartFire(Func<Player, dynamic[], bool> handler);
        [Template("Program.RuntimeApi.once('startFire', {0})")] public static extern VarionEventHandle OnceStartFire(Action<Player, dynamic[]> handler);
        [Template("Program.RuntimeApi.off('startFire', {0})")] public static extern void OffStartFire(Func<Player, dynamic[], bool> handler);
        [Template("Program.RuntimeApi.off('startFire', {0})")] public static extern void OffStartFire(Action<Player, dynamic[]> handler);
        [Template("Program.RuntimeApi.on('startProjectile', {0})")] public static extern VarionEventHandle OnStartProjectile(Func<Player, Vector3, Vector3, double, double, bool> handler);
        [Template("Program.RuntimeApi.on('startProjectile', {0})")] public static extern VarionEventHandle OnStartProjectile(Action<Player, Vector3, Vector3, double, double> handler);
        [Template("Program.RuntimeApi.once('startProjectile', {0})")] public static extern VarionEventHandle OnceStartProjectile(Func<Player, Vector3, Vector3, double, double, bool> handler);
        [Template("Program.RuntimeApi.once('startProjectile', {0})")] public static extern VarionEventHandle OnceStartProjectile(Action<Player, Vector3, Vector3, double, double> handler);
        [Template("Program.RuntimeApi.off('startProjectile', {0})")] public static extern void OffStartProjectile(Func<Player, Vector3, Vector3, double, double, bool> handler);
        [Template("Program.RuntimeApi.off('startProjectile', {0})")] public static extern void OffStartProjectile(Action<Player, Vector3, Vector3, double, double> handler);
        [Template("Program.RuntimeApi.on('startSyncedScene', {0})")] public static extern VarionEventHandle OnStartSyncedScene(Func<Player, double, Vector3, Vector3, double, dynamic[], bool> handler);
        [Template("Program.RuntimeApi.on('startSyncedScene', {0})")] public static extern VarionEventHandle OnStartSyncedScene(Action<Player, double, Vector3, Vector3, double, dynamic[]> handler);
        [Template("Program.RuntimeApi.once('startSyncedScene', {0})")] public static extern VarionEventHandle OnceStartSyncedScene(Func<Player, double, Vector3, Vector3, double, dynamic[], bool> handler);
        [Template("Program.RuntimeApi.once('startSyncedScene', {0})")] public static extern VarionEventHandle OnceStartSyncedScene(Action<Player, double, Vector3, Vector3, double, dynamic[]> handler);
        [Template("Program.RuntimeApi.off('startSyncedScene', {0})")] public static extern void OffStartSyncedScene(Func<Player, double, Vector3, Vector3, double, dynamic[], bool> handler);
        [Template("Program.RuntimeApi.off('startSyncedScene', {0})")] public static extern void OffStartSyncedScene(Action<Player, double, Vector3, Vector3, double, dynamic[]> handler);
        [Template("Program.RuntimeApi.on('stopSyncedScene', {0})")] public static extern VarionEventHandle OnStopSyncedScene(Func<Player, double, bool> handler);
        [Template("Program.RuntimeApi.on('stopSyncedScene', {0})")] public static extern VarionEventHandle OnStopSyncedScene(Action<Player, double> handler);
        [Template("Program.RuntimeApi.once('stopSyncedScene', {0})")] public static extern VarionEventHandle OnceStopSyncedScene(Func<Player, double, bool> handler);
        [Template("Program.RuntimeApi.once('stopSyncedScene', {0})")] public static extern VarionEventHandle OnceStopSyncedScene(Action<Player, double> handler);
        [Template("Program.RuntimeApi.off('stopSyncedScene', {0})")] public static extern void OffStopSyncedScene(Func<Player, double, bool> handler);
        [Template("Program.RuntimeApi.off('stopSyncedScene', {0})")] public static extern void OffStopSyncedScene(Action<Player, double> handler);
        [Template("Program.RuntimeApi.on('streamSyncedMetaChange', {0})")] public static extern VarionEventHandle OnStreamSyncedMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('streamSyncedMetaChange', {0})")] public static extern VarionEventHandle OnceStreamSyncedMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('streamSyncedMetaChange', {0})")] public static extern void OffStreamSyncedMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('syncedMetaChange', {0})")] public static extern VarionEventHandle OnSyncedMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('syncedMetaChange', {0})")] public static extern VarionEventHandle OnceSyncedMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('syncedMetaChange', {0})")] public static extern void OffSyncedMetaChange(Action<dynamic, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('updateSyncedScene', {0})")] public static extern VarionEventHandle OnUpdateSyncedScene(Func<Player, double, double, bool> handler);
        [Template("Program.RuntimeApi.on('updateSyncedScene', {0})")] public static extern VarionEventHandle OnUpdateSyncedScene(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('updateSyncedScene', {0})")] public static extern VarionEventHandle OnceUpdateSyncedScene(Func<Player, double, double, bool> handler);
        [Template("Program.RuntimeApi.once('updateSyncedScene', {0})")] public static extern VarionEventHandle OnceUpdateSyncedScene(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('updateSyncedScene', {0})")] public static extern void OffUpdateSyncedScene(Func<Player, double, double, bool> handler);
        [Template("Program.RuntimeApi.off('updateSyncedScene', {0})")] public static extern void OffUpdateSyncedScene(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('vehicleAttach', {0})")] public static extern VarionEventHandle OnVehicleAttach(Action<VehicleRef, VehicleRef> handler);
        [Template("Program.RuntimeApi.once('vehicleAttach', {0})")] public static extern VarionEventHandle OnceVehicleAttach(Action<VehicleRef, VehicleRef> handler);
        [Template("Program.RuntimeApi.off('vehicleAttach', {0})")] public static extern void OffVehicleAttach(Action<VehicleRef, VehicleRef> handler);
        [Template("Program.RuntimeApi.on('vehicleDamage', {0})")] public static extern VarionEventHandle OnVehicleDamage(Action<VehicleRef, BaseObject, double, double, double, double, double> handler);
        [Template("Program.RuntimeApi.once('vehicleDamage', {0})")] public static extern VarionEventHandle OnceVehicleDamage(Action<VehicleRef, BaseObject, double, double, double, double, double> handler);
        [Template("Program.RuntimeApi.off('vehicleDamage', {0})")] public static extern void OffVehicleDamage(Action<VehicleRef, BaseObject, double, double, double, double, double> handler);
        [Template("Program.RuntimeApi.on('vehicleDestroy', {0})")] public static extern VarionEventHandle OnVehicleDestroy(Action<Vehicle> handler);
        [Template("Program.RuntimeApi.once('vehicleDestroy', {0})")] public static extern VarionEventHandle OnceVehicleDestroy(Action<Vehicle> handler);
        [Template("Program.RuntimeApi.off('vehicleDestroy', {0})")] public static extern void OffVehicleDestroy(Action<Vehicle> handler);
        [Template("Program.RuntimeApi.on('vehicleDetach', {0})")] public static extern VarionEventHandle OnVehicleDetach(Action<VehicleRef, VehicleRef> handler);
        [Template("Program.RuntimeApi.once('vehicleDetach', {0})")] public static extern VarionEventHandle OnceVehicleDetach(Action<VehicleRef, VehicleRef> handler);
        [Template("Program.RuntimeApi.off('vehicleDetach', {0})")] public static extern void OffVehicleDetach(Action<VehicleRef, VehicleRef> handler);
        [Template("Program.RuntimeApi.on('vehicleHorn', {0})")] public static extern VarionEventHandle OnVehicleHorn(Func<Vehicle, Player, bool, bool> handler);
        [Template("Program.RuntimeApi.on('vehicleHorn', {0})")] public static extern VarionEventHandle OnVehicleHorn(Action<Vehicle, Player, bool> handler);
        [Template("Program.RuntimeApi.once('vehicleHorn', {0})")] public static extern VarionEventHandle OnceVehicleHorn(Func<Vehicle, Player, bool, bool> handler);
        [Template("Program.RuntimeApi.once('vehicleHorn', {0})")] public static extern VarionEventHandle OnceVehicleHorn(Action<Vehicle, Player, bool> handler);
        [Template("Program.RuntimeApi.off('vehicleHorn', {0})")] public static extern void OffVehicleHorn(Func<Vehicle, Player, bool, bool> handler);
        [Template("Program.RuntimeApi.off('vehicleHorn', {0})")] public static extern void OffVehicleHorn(Action<Vehicle, Player, bool> handler);
        [Template("Program.RuntimeApi.on('vehicleSiren', {0})")] public static extern VarionEventHandle OnVehicleSiren(Action<VehicleRef, bool> handler);
        [Template("Program.RuntimeApi.once('vehicleSiren', {0})")] public static extern VarionEventHandle OnceVehicleSiren(Action<VehicleRef, bool> handler);
        [Template("Program.RuntimeApi.off('vehicleSiren', {0})")] public static extern void OffVehicleSiren(Action<VehicleRef, bool> handler);
        [Template("Program.RuntimeApi.on('voiceConnection', {0})")] public static extern VarionEventHandle OnVoiceConnection(Action<double> handler);
        [Template("Program.RuntimeApi.once('voiceConnection', {0})")] public static extern VarionEventHandle OnceVoiceConnection(Action<double> handler);
        [Template("Program.RuntimeApi.off('voiceConnection', {0})")] public static extern void OffVoiceConnection(Action<double> handler);
        [Template("Program.RuntimeApi.on('weaponDamage', {0})")] public static extern VarionEventHandle OnWeaponDamage(Func<Player, dynamic, double, double, Vector3, double, Player, dynamic, double> handler);
        [Template("Program.RuntimeApi.on('weaponDamage', {0})")] public static extern VarionEventHandle OnWeaponDamage(Func<Player, dynamic, double, double, Vector3, double, Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.on('weaponDamage', {0})")] public static extern VarionEventHandle OnWeaponDamage(Action<Player, dynamic, double, double, Vector3, double, Player, dynamic> handler);
        [Template("Program.RuntimeApi.once('weaponDamage', {0})")] public static extern VarionEventHandle OnceWeaponDamage(Func<Player, dynamic, double, double, Vector3, double, Player, dynamic, double> handler);
        [Template("Program.RuntimeApi.once('weaponDamage', {0})")] public static extern VarionEventHandle OnceWeaponDamage(Func<Player, dynamic, double, double, Vector3, double, Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.once('weaponDamage', {0})")] public static extern VarionEventHandle OnceWeaponDamage(Action<Player, dynamic, double, double, Vector3, double, Player, dynamic> handler);
        [Template("Program.RuntimeApi.off('weaponDamage', {0})")] public static extern void OffWeaponDamage(Func<Player, dynamic, double, double, Vector3, double, Player, dynamic, double> handler);
        [Template("Program.RuntimeApi.off('weaponDamage', {0})")] public static extern void OffWeaponDamage(Func<Player, dynamic, double, double, Vector3, double, Player, dynamic, bool> handler);
        [Template("Program.RuntimeApi.off('weaponDamage', {0})")] public static extern void OffWeaponDamage(Action<Player, dynamic, double, double, Vector3, double, Player, dynamic> handler);
    }

}
