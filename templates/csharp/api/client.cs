// Generated from the VARION TypeScript declarations. Run npm run types:sync to refresh.
using System;
using Transpose;

namespace Varion
{
    [External, Name("Program.RuntimeApi")]
    public static class Api
    {
        [Name("AreaBlip")] public static extern dynamic AreaBlip { get; }
        [Name("Audio")] public static extern dynamic Audio { get; }
        [Name("AudioCategories")] public static extern dynamic AudioCategories { get; }
        [Name("AudioCategory")] public static extern dynamic AudioCategory { get; }
        [Name("AudioFilter")] public static extern dynamic AudioFilter { get; }
        [Name("AudioOutput")] public static extern dynamic AudioOutput { get; }
        [Name("AudioOutputAttached")] public static extern dynamic AudioOutputAttached { get; }
        [Name("AudioOutputFrontend")] public static extern dynamic AudioOutputFrontend { get; }
        [Name("AudioOutputWorld")] public static extern dynamic AudioOutputWorld { get; }
        [Name("BaseObject")] public static extern dynamic BaseObject { get; }
        [Name("BaseObjectType")] public static extern dynamic BaseObjectType { get; }
        [Name("Blip")] public static extern dynamic Blip { get; }
        [Name("BlipColor")] public static extern dynamic BlipColor { get; }
        [Name("BlipSprite")] public static extern dynamic BlipSprite { get; }
        [Name("BlipType")] public static extern dynamic BlipType { get; }
        [Name("BodyPart")] public static extern dynamic BodyPart { get; }
        [Name("branch")] public static extern string Branch { get; }
        public delegate dynamic CallServerCall(string @rpcName, params object[] @args);
        public static extern CallServerCall CallServer { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'callServer')")] get; }
        [Name("Checkpoint")] public static extern dynamic Checkpoint { get; }
        [Name("CheckpointType")] public static extern dynamic CheckpointType { get; }
        [Name("Colshape")] public static extern dynamic Colshape { get; }
        [Name("ColShape")] public static extern dynamic ColShape { get; }
        [Name("ColshapeCircle")] public static extern dynamic ColshapeCircle { get; }
        [Name("ColshapeCuboid")] public static extern dynamic ColshapeCuboid { get; }
        [Name("ColshapeCylinder")] public static extern dynamic ColshapeCylinder { get; }
        [Name("ColshapePolygon")] public static extern dynamic ColshapePolygon { get; }
        [Name("ColshapeRectangle")] public static extern dynamic ColshapeRectangle { get; }
        [Name("ColshapeSphere")] public static extern dynamic ColshapeSphere { get; }
        [Name("ColShapeType")] public static extern dynamic ColShapeType { get; }
        [Name("ConfigFlag")] public static extern dynamic ConfigFlag { get; }
        [Name("console")] public static extern dynamic Console { get; }
        [Name("CookiePriority")] public static extern dynamic CookiePriority { get; }
        [Name("CookieSameSite")] public static extern dynamic CookieSameSite { get; }
        [Name("debug")] public static extern bool Debug { get; }
        [Name("defaultDimension")] public static extern double DefaultDimension { get; }
        [Name("Discord")] public static extern dynamic Discord { get; }
        public delegate void EmitCall(string @eventName, params object[] @args);
        public static extern EmitCall Emit { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emit')")] get; }
        public delegate void EmitRawCall(string @eventName, params object[] @args);
        public static extern EmitRawCall EmitRaw { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitRaw')")] get; }
        public delegate dynamic EmitRpcCall(string @rpcName, params object[] @args);
        public static extern EmitRpcCall EmitRpc { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitRpc')")] get; }
        public delegate void EmitServerCall(string @eventName, params object[] @args);
        public static extern EmitServerCall EmitServer { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitServer')")] get; }
        public delegate void EmitServerRawCall(string @eventName, params object[] @args);
        public static extern EmitServerRawCall EmitServerRaw { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitServerRaw')")] get; }
        public delegate void EmitServerUnreliableCall(string @eventName, params object[] @args);
        public static extern EmitServerUnreliableCall EmitServerUnreliable { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'emitServerUnreliable')")] get; }
        [Name("Entity")] public static extern dynamic Entity { get; }
        public delegate void ErrorCall(params object[] @args);
        public static extern ErrorCall Error { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'error')")] get; }
        [Name("Event")] public static extern dynamic Event { get; }
        [Name("exports")] public static extern dynamic Exports { get; }
        [Name("File")] public static extern dynamic File { get; }
        [Name("FileEncoding")] public static extern dynamic FileEncoding { get; }
        [Name("FocusData")] public static extern dynamic FocusData { get; }
        [Name("Font")] public static extern dynamic Font { get; }
        [Name("game")] public static extern dynamic Game { get; }
        [Name("GameFont")] public static extern dynamic GameFont { get; }
        [Name("Gamepad")] public static extern dynamic Gamepad { get; }
        [Name("GamepadButton")] public static extern dynamic GamepadButton { get; }
        [Name("globalDimension")] public static extern double GlobalDimension { get; }
        [Name("HandlingData")] public static extern dynamic HandlingData { get; }
        [Name("Http")] public static extern dynamic Http { get; }
        [Name("HttpClient")] public static extern dynamic HttpClient { get; }
        [Name("Interior")] public static extern dynamic Interior { get; }
        [Name("InteriorPortal")] public static extern dynamic InteriorPortal { get; }
        [Name("InteriorRoom")] public static extern dynamic InteriorRoom { get; }
        [Name("isClient")] public static extern bool IsClient { get; }
        [Name("isServer")] public static extern bool IsServer { get; }
        [Name("Key")] public static extern dynamic Key { get; }
        [Name("Keybind")] public static extern dynamic Keybind { get; }
        [Name("KeyCode")] public static extern dynamic KeyCode { get; }
        [Name("LicenseType")] public static extern dynamic LicenseType { get; }
        [Name("locale")] public static extern string Locale { get; }
        [Name("Locale")] public static extern dynamic LocaleType { get; }
        [Name("LocalObject")] public static extern dynamic LocalObject { get; }
        [Name("LocalPed")] public static extern dynamic LocalPed { get; }
        [Name("LocalStorage")] public static extern dynamic LocalStorage { get; }
        [Name("LocalVehicle")] public static extern dynamic LocalVehicle { get; }
        public delegate void LogCall(params object[] @args);
        public static extern LogCall Log { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'log')")] get; }
        public delegate void LogDebugCall(params object[] @args);
        public static extern LogDebugCall LogDebug { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'logDebug')")] get; }
        public delegate void LogErrorCall(params object[] @args);
        public static extern LogErrorCall LogError { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'logError')")] get; }
        public delegate void LogWarningCall(params object[] @args);
        public static extern LogWarningCall LogWarning { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'logWarning')")] get; }
        [Name("MapZoomData")] public static extern dynamic MapZoomData { get; }
        [Name("Marker")] public static extern dynamic Marker { get; }
        [Name("MarkerType")] public static extern dynamic MarkerType { get; }
        [Name("MemoryBuffer")] public static extern dynamic MemoryBuffer { get; }
        [Name("ModelType")] public static extern dynamic ModelType { get; }
        [Name("MValue")] public static extern dynamic MValue { get; }
        [Name("natives")] public static extern dynamic Natives { get; }
        [Name("Object")] public static extern dynamic GameObject { get; }
        [Name("Ped")] public static extern dynamic Ped { get; }
        [Name("PedConfigFlag")] public static extern dynamic PedConfigFlag { get; }
        [Name("Permission")] public static extern dynamic Permission { get; }
        [Name("PermissionState")] public static extern dynamic PermissionState { get; }
        [Name("Player")] public static extern dynamic Player { get; }
        [Name("PointBlip")] public static extern dynamic PointBlip { get; }
        [Name("Profiler")] public static extern dynamic Profiler { get; }
        [Name("Quaternion")] public static extern dynamic Quaternion { get; }
        [Name("RadiusBlip")] public static extern dynamic RadiusBlip { get; }
        [Name("Rendering")] public static extern dynamic Rendering { get; }
        [Name("Resource")] public static extern dynamic Resource { get; }
        [Name("resourceName")] public static extern string ResourceName { get; }
        [Name("RGBA")] public static extern dynamic RGBA { get; }
        [Name("RmlDocument")] public static extern dynamic RmlDocument { get; }
        [Name("RmlElement")] public static extern dynamic RmlElement { get; }
        [Name("sdkVersion")] public static extern string SdkVersion { get; }
        [Name("Seat")] public static extern dynamic Seat { get; }
        [Name("StatName")] public static extern dynamic StatName { get; }
        [Name("TextAlign")] public static extern dynamic TextAlign { get; }
        [Name("TextLabel")] public static extern dynamic TextLabel { get; }
        [Name("TextLabelAlignment")] public static extern dynamic TextLabelAlignment { get; }
        [Name("Timers")] public static extern dynamic Timers { get; }
        [Name("Utils")] public static extern dynamic Utils { get; }
        [Name("Vector2")] public static extern dynamic Vector2 { get; }
        [Name("Vector3")] public static extern dynamic Vector3 { get; }
        [Name("Vehicle")] public static extern dynamic Vehicle { get; }
        [Name("VehicleIndicatorLights")] public static extern dynamic VehicleIndicatorLights { get; }
        [Name("VehicleLockState")] public static extern dynamic VehicleLockState { get; }
        [Name("version")] public static extern string Version { get; }
        [Name("VirtualEntity")] public static extern dynamic VirtualEntity { get; }
        [Name("VirtualEntityGroup")] public static extern dynamic VirtualEntityGroup { get; }
        [Name("Voice")] public static extern dynamic Voice { get; }
        [Name("VoiceChannel")] public static extern dynamic VoiceChannel { get; }
        [Name("VoiceConnectionState")] public static extern dynamic VoiceConnectionState { get; }
        public delegate void WarnCall(params object[] @args);
        public static extern WarnCall Warn { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi, 'warn')")] get; }
        [Name("WatermarkPosition")] public static extern dynamic WatermarkPosition { get; }
        [Name("WeaponData")] public static extern dynamic WeaponData { get; }
        [Name("WeaponObject")] public static extern dynamic WeaponObject { get; }
        [Name("WebSocketClient")] public static extern dynamic WebSocketClient { get; }
        [Name("WebSocketReadyState")] public static extern dynamic WebSocketReadyState { get; }
        [Name("WebView")] public static extern dynamic WebView { get; }
        [Name("Worker")] public static extern dynamic Worker { get; }
        [Name("WorldObject")] public static extern dynamic WorldObject { get; }
        [Template("Program.RuntimeApi.addGxtText(Program.RuntimeApi.csPlain({0}), {1})")] public static extern void AddGxtText(object @label, string @text);
        [Template("Program.RuntimeApi.addVoiceFilter(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern bool AddVoiceFilter(object @player, object @filter);
        [Template("Program.RuntimeApi.applyHandlingOverrides(Program.RuntimeApi.csPlain({0}))")] public static extern void ApplyHandlingOverrides(object @overrides);
        [Template("Program.RuntimeApi.applyMapZoomOverrides(Program.RuntimeApi.csPlain({0}))")] public static extern void ApplyMapZoomOverrides(object @overrides);
        [Name("assetUrl")] public static extern string AssetUrl(string @resourceName, string @path);
        [Name("beginScaleformMovieMethodMinimap")] public static extern bool BeginScaleformMovieMethodMinimap(string @methodName);
        [Name("clearEveryTick")] public static extern void ClearEveryTick(double @id);
        [Name("clearInterval")] public static extern void ClearInterval(double @id);
        [Name("clearLocallyMuted")] public static extern void ClearLocallyMuted();
        [Name("clearNextTick")] public static extern void ClearNextTick(double @id);
        [Template("Program.RuntimeApi.clearPedProp(Program.RuntimeApi.csPlain({0}), {1})")] public static extern void ClearPedProp(object @ped, double @component);
        [Name("clearTimeout")] public static extern void ClearTimeout(double @id);
        [Name("clearTimer")] public static extern void ClearTimer(double @id);
        [Name("copyToClipboard")] public static extern void CopyToClipboard(string @text);
        [Name("deleteLocalMeta")] public static extern void DeleteLocalMeta(string @key);
        [Name("deleteMeta")] public static extern void DeleteMeta(string @key);
        [Name("deleteStreamSyncedMeta")] public static extern bool DeleteStreamSyncedMeta(string @key);
        [Template("Program.RuntimeApi.deleteStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public static extern dynamic DeleteStreamSyncedMeta(string @key, object @options);
        [Name("doesConfigFlagExist")] public static extern bool DoesConfigFlagExist(string @flag);
        [Name("everyTick")] public static extern double EveryTick(Action @callback);
        [Template("Program.RuntimeApi.fetch({0}, Program.RuntimeApi.csPlain({1}))")] public static extern dynamic Fetch(string @pathOrUrl, object @options);
        [Name("fetch")] public static extern dynamic Fetch(string @pathOrUrl);
        [Name("gameControlsEnabled")] public static extern bool GameControlsEnabled();
        [Name("getAllResources")] public static extern Resource[] GetAllResources();
        [Name("getCamForwardVector")] public static extern dynamic GetCamForwardVector();
        [Name("getCamFov")] public static extern double GetCamFov();
        [Name("getCamPos")] public static extern Vector3 GetCamPos();
        [Name("getCamRot")] public static extern dynamic GetCamRot(double @order);
        [Name("getCamRot")] public static extern dynamic GetCamRot();
        [Name("getConfigFlag")] public static extern bool GetConfigFlag(string @flag);
        [Name("getConnectionPhase")] public static extern string GetConnectionPhase();
        [Name("getCursorPos")] public static extern Vector2 GetCursorPos(bool @normalized);
        [Name("getCursorPos")] public static extern Vector2 GetCursorPos();
        [Name("getEntitiesInDimension")] public static extern dynamic[] GetEntitiesInDimension(double @dimension);
        [Template("Program.RuntimeApi.getEventListeners(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic[] GetEventListeners(object @eventName);
        [Name("getEventListeners")] public static extern dynamic[] GetEventListeners();
        [Name("getFps")] public static extern double GetFps();
        [Name("getGamepads")] public static extern Gamepad[] GetGamepads();
        [Template("Program.RuntimeApi.getGxtText(Program.RuntimeApi.csPlain({0}))")] public static extern string GetGxtText(object @label);
        [Name("getHeadshotBase64")] public static extern dynamic GetHeadshotBase64(double @headshotId);
        [Name("getLicenseHash")] public static extern string GetLicenseHash();
        [Name("getLicenseType")] public static extern double GetLicenseType();
        [Name("getLocale")] public static extern string GetLocale();
        [Template("Program.RuntimeApi.getLocalEventListeners(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic[] GetLocalEventListeners(object @eventName);
        [Name("getLocalEventListeners")] public static extern dynamic[] GetLocalEventListeners();
        [Name("getLocalMeta")] public static extern dynamic GetLocalMeta(string @key);
        [Name("getLocalMetaKeys")] public static extern string[] GetLocalMetaKeys();
        [Name("getMeta")] public static extern dynamic GetMeta(string @key);
        [Name("getMetaKeys")] public static extern string[] GetMetaKeys();
        [Name("getMsPerGameMinute")] public static extern double GetMsPerGameMinute();
        [Name("getNativePeds")] public static extern dynamic[] GetNativePeds();
        [Name("getNativeVehicles")] public static extern VehicleRef[] GetNativeVehicles();
        [Name("getNetTime")] public static extern double GetNetTime();
        [Name("getObjects")] public static extern GameObject[] GetObjects();
        [Name("getObjectsInDimension")] public static extern GameObject[] GetObjectsInDimension(double @dimension);
        [Name("getPackedStat")] public static extern dynamic GetPackedStat(double @index, double @characterSlot);
        [Name("getPackedStat")] public static extern dynamic GetPackedStat(double @index);
        [Name("getPackedStatBool")] public static extern dynamic GetPackedStatBool(double @index, double @characterSlot);
        [Name("getPackedStatBool")] public static extern dynamic GetPackedStatBool(double @index);
        [Name("getPedBonePos")] public static extern Vector3 GetPedBonePos(double @ped, double @boneId);
        [Name("getPeds")] public static extern dynamic[] GetPeds();
        [Name("getPedsInDimension")] public static extern dynamic[] GetPedsInDimension(double @dimension);
        [Name("getPermissionState")] public static extern double GetPermissionState(double @permission);
        [Name("getPing")] public static extern double GetPing();
        [Name("getPlayers")] public static extern Player[] GetPlayers();
        [Name("getPlayersInDimension")] public static extern Player[] GetPlayersInDimension(double @dimension);
        [Name("getPoolCount")] public static extern double GetPoolCount(string @poolName);
        [Name("getPoolEntities")] public static extern double[] GetPoolEntities(string @poolName);
        [Name("getPoolSize")] public static extern double GetPoolSize(string @poolName);
        [Template("Program.RuntimeApi.getRemoteEventListeners(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic[] GetRemoteEventListeners(object @eventName);
        [Name("getRemoteEventListeners")] public static extern dynamic[] GetRemoteEventListeners();
        [Name("getResourceConfig")] public static extern dynamic GetResourceConfig(string @resourceName);
        [Name("getResourceConfig")] public static extern dynamic GetResourceConfig();
        [Name("getResourceExports")] public static extern dynamic GetResourceExports(string @name);
        [Name("getResourcePath")] public static extern string GetResourcePath(string @name, string @path);
        [Name("getResourcePath")] public static extern string GetResourcePath(string @name);
        [Name("getResources")] public static extern Resource[] GetResources();
        [Name("getScreenResolution")] public static extern Vector2 GetScreenResolution();
        [Name("getServerHost")] public static extern string GetServerHost();
        [Name("getServerIp")] public static extern string GetServerIp();
        [Name("getServerName")] public static extern string GetServerName();
        [Name("getServerPort")] public static extern double GetServerPort();
        [Name("getServerTime")] public static extern double GetServerTime();
        [Name("getStat")] public static extern dynamic GetStat(string @name, double @slot);
        [Name("getStat")] public static extern dynamic GetStat(string @name);
        [Name("getStatBool")] public static extern dynamic GetStatBool(string @name, double @slot);
        [Name("getStatBool")] public static extern dynamic GetStatBool(string @name);
        [Name("getStatFloat")] public static extern dynamic GetStatFloat(string @name, double @slot);
        [Name("getStatFloat")] public static extern dynamic GetStatFloat(string @name);
        [Name("getSyncedMeta")] public static extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public static extern string[] GetSyncedMetaKeys();
        [Name("getTotalPacketsLost")] public static extern dynamic GetTotalPacketsLost();
        [Name("getTotalPacketsSent")] public static extern dynamic GetTotalPacketsSent();
        [Template("Program.RuntimeApi.getUnreliableRemoteEventListeners(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic[] GetUnreliableRemoteEventListeners(object @eventName);
        [Name("getUnreliableRemoteEventListeners")] public static extern dynamic[] GetUnreliableRemoteEventListeners();
        [Template("Program.RuntimeApi.getVehicleHandling(Program.RuntimeApi.csPlain({0}))")] public static extern HandlingData GetVehicleHandling(object @vehicle);
        [Name("getVehicles")] public static extern VehicleRef[] GetVehicles();
        [Name("getVehiclesInDimension")] public static extern VehicleRef[] GetVehiclesInDimension(double @dimension);
        [Name("getVoiceConnectionState")] public static extern double GetVoiceConnectionState();
        [Template("Program.RuntimeApi.getVoiceFilter(Program.RuntimeApi.csPlain({0}))")] public static extern AudioFilter GetVoiceFilter(object @player);
        [Template("Program.RuntimeApi.getVoiceNonSpatialVolume(Program.RuntimeApi.csPlain({0}))")] public static extern double GetVoiceNonSpatialVolume(object @player);
        [Name("getVoicePlayers")] public static extern double[] GetVoicePlayers();
        [Template("Program.RuntimeApi.getVoiceSpatialVolume(Program.RuntimeApi.csPlain({0}))")] public static extern double GetVoiceSpatialVolume(object @player);
        [Template("Program.RuntimeApi.hash(Program.RuntimeApi.csPlain({0}))")] public static extern double Hash(object @value);
        [Name("hasLocalMeta")] public static extern bool HasLocalMeta(string @key);
        [Name("hasMeta")] public static extern bool HasMeta(string @key);
        [Name("hasPermission")] public static extern bool HasPermission(double @permission);
        [Name("hasResource")] public static extern bool HasResource(string @name);
        [Name("hasSyncedMeta")] public static extern bool HasSyncedMeta(string @key);
        [Name("httpUrl")] public static extern string HttpUrl(string @path);
        [Name("isCamFrozen")] public static extern bool IsCamFrozen();
        [Name("isConnected")] public static extern bool IsConnected();
        [Name("isConsoleOpen")] public static extern bool IsConsoleOpen();
        [Name("isCursorVisible")] public static extern bool IsCursorVisible();
        [Name("isFullScreen")] public static extern bool IsFullScreen();
        [Name("isGameFocused")] public static extern bool IsGameFocused();
        [Name("isInStreamerMode")] public static extern bool IsInStreamerMode();
        [Template("Program.RuntimeApi.isKeyDown(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsKeyDown(object @key);
        [Template("Program.RuntimeApi.isKeyToggled(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsKeyToggled(object @key);
        [Name("isMenuOpen")] public static extern bool IsMenuOpen();
        [Template("Program.RuntimeApi.isModelLoaded(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic IsModelLoaded(object @model);
        [Name("isPaused")] public static extern bool IsPaused();
        [Name("isPointOnScreen")] public static extern bool IsPointOnScreen(double @x, double @y, double @z);
        [Template("Program.RuntimeApi.isPointOnScreen(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsPointOnScreen(object @point);
        [Name("isRadarHidden")] public static extern bool IsRadarHidden();
        [Template("Program.RuntimeApi.isTextureExistInArchetype(Program.RuntimeApi.csPlain({0}), {1})")] public static extern bool IsTextureExistInArchetype(object @modelHash, string @targetTextureName);
        [Template("Program.RuntimeApi.joaat(Program.RuntimeApi.csPlain({0}))")] public static extern double Joaat(object @value);
        [Template("Program.RuntimeApi.loadModel(Program.RuntimeApi.csPlain({0}))")] public static extern void LoadModel(object @model);
        [Template("Program.RuntimeApi.loadModelAsync(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic LoadModelAsync(object @model, double @timeoutMs);
        [Template("Program.RuntimeApi.loadModelAsync(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic LoadModelAsync(object @model);
        [Name("loadRmlFont")] public static extern void LoadRmlFont(string @path, string @name, bool @italic, bool @bold);
        [Name("loadRmlFont")] public static extern void LoadRmlFont(string @path, string @name, bool @italic);
        [Name("loadRmlFont")] public static extern void LoadRmlFont(string @path, string @name);
        [Name("loadYtyp")] public static extern bool LoadYtyp(string @path);
        [Name("muteInput")] public static extern void MuteInput(bool @muted);
        [Name("muteInput")] public static extern void MuteInput();
        [Name("nextTick")] public static extern double NextTick(Action @callback);
        [Name("off")] public static extern void Off(string @event, Delegate @handler);
        [Name("off")] public static extern void Off(Delegate @handler);
        [Template("Program.RuntimeApi.offRpc({0}, {1})")] public static extern void OffRpc(string @rpcName, Delegate @handler);
        [Template("Program.RuntimeApi.offRpc({0})")] public static extern void OffRpc(string @rpcName);
        [Name("offServer")] public static extern void OffServer(string @eventName, Delegate @handler);
        [Name("offServer")] public static extern void OffServer(Delegate @handler);
        [Name("offServerUnreliable")] public static extern void OffServerUnreliable(string @eventName, Delegate @handler);
        [Name("offWebView")] public static extern void OffWebView(string @eventName, Delegate @handler);
        [Name("on")] public static extern VarionEventHandle On(string @event, Delegate @handler);
        [Name("on")] public static extern VarionEventHandle On(Delegate @handler);
        [Name("once")] public static extern VarionEventHandle Once(string @event, Delegate @handler);
        [Name("once")] public static extern VarionEventHandle Once(Delegate @handler);
        [Name("onceServer")] public static extern VarionEventHandle OnceServer(string @eventName, Delegate @handler);
        [Name("onceServer")] public static extern VarionEventHandle OnceServer(Delegate @handler);
        [Name("onceServerUnreliable")] public static extern VarionEventHandle OnceServerUnreliable(string @eventName, Delegate @handler);
        [Name("onceWebView")] public static extern VarionEventHandle OnceWebView(string @eventName, Delegate @handler);
        [Template("Program.RuntimeApi.onRpc({0}, {1})")] public static extern VarionEventHandle OnRpc(string @rpcName, Delegate @handler);
        [Name("onServer")] public static extern VarionEventHandle OnServer(string @eventName, Delegate @handler);
        [Name("onServer")] public static extern VarionEventHandle OnServer(Delegate @handler);
        [Name("onServerUnreliable")] public static extern VarionEventHandle OnServerUnreliable(string @eventName, Delegate @handler);
        [Name("onWebView")] public static extern VarionEventHandle OnWebView(string @eventName, Delegate @handler);
        [Template("Program.RuntimeApi.raycast(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern dynamic Raycast(object @from, object @to, object @options);
        [Template("Program.RuntimeApi.raycast(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic Raycast(object @from, object @to);
        [Name("readFile")] public static extern dynamic ReadFile(string @path, string @encoding);
        [Name("readFile")] public static extern dynamic ReadFile(string @path);
        [Template("Program.RuntimeApi.removeGxtText(Program.RuntimeApi.csPlain({0}))")] public static extern void RemoveGxtText(object @label);
        [Name("removeIpl")] public static extern void RemoveIpl(string @ipl);
        [Template("Program.RuntimeApi.removeVoiceFilter(Program.RuntimeApi.csPlain({0}))")] public static extern bool RemoveVoiceFilter(object @player);
        [Template("Program.RuntimeApi.removeVoicePlayer(Program.RuntimeApi.csPlain({0}))")] public static extern bool RemoveVoicePlayer(object @player);
        [Name("requestIpl")] public static extern void RequestIpl(string @ipl);
        [Name("requestPermission")] public static extern dynamic RequestPermission(double @permission);
        [Template("Program.RuntimeApi.requestStreamSyncedMetaSet({0}, Program.RuntimeApi.csPlain({1}))")] public static extern bool RequestStreamSyncedMetaSet(string @key, object @value);
        [Template("Program.RuntimeApi.requestStreamSyncedMetaSet({0}, Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern dynamic RequestStreamSyncedMetaSet(string @key, object @value, object @options);
        [Name("require")] public static extern dynamic Require(string @name);
        [Name("resetAllStats")] public static extern bool ResetAllStats(double @characterSlot);
        [Name("resetAllStats")] public static extern bool ResetAllStats();
        [Name("resetMinimapComponentPosition")] public static extern void ResetMinimapComponentPosition(string @name);
        [Name("resetStat")] public static extern dynamic ResetStat(string @name);
        [Name("rmlControlsEnabled")] public static extern bool RmlControlsEnabled();
        [Name("screenToWorld")] public static extern dynamic ScreenToWorld(double @screenX, double @screenY, double @depth);
        [Template("Program.RuntimeApi.screenToWorld(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic ScreenToWorld(object @screenX, double @screenY);
        [Template("Program.RuntimeApi.screenToWorld(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic ScreenToWorld(object @point);
        [Name("screenToWorldAsync")] public static extern dynamic ScreenToWorldAsync(double @screenX, double @screenY, double @depth);
        [Template("Program.RuntimeApi.screenToWorldAsync(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic ScreenToWorldAsync(object @screenX, double @screenY);
        [Template("Program.RuntimeApi.screenToWorldAsync(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic ScreenToWorldAsync(object @point);
        [Name("setCamFrozen")] public static extern void SetCamFrozen(bool @state);
        [Name("setClockSyncActive")] public static extern void SetClockSyncActive(bool @active);
        [Name("setConfigFlag")] public static extern void SetConfigFlag(string @flag, bool @state);
        [Template("Program.RuntimeApi.setCursorPos(Program.RuntimeApi.csPlain({0}), {1})")] public static extern void SetCursorPos(object @pos, bool @normalized);
        [Template("Program.RuntimeApi.setCursorPos(Program.RuntimeApi.csPlain({0}))")] public static extern void SetCursorPos(object @pos);
        [Name("setInterval")] public static extern double SetInterval(Action @callback, double @delayMs);
        [Name("setInterval")] public static extern double SetInterval(Action @callback);
        [Template("Program.RuntimeApi.setLocalMeta({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void SetLocalMeta(string @key, object @value);
        [Template("Program.RuntimeApi.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void SetMeta(string @key, object @value);
        [Name("setMinimapComponentPosition")] public static extern void SetMinimapComponentPosition(string @name, string @alignX, string @alignY, double @posX, double @posY, double @sizeX, double @sizeY);
        [Template("Program.RuntimeApi.setMinimapComponentPosition({0}, {1}, {2}, Program.RuntimeApi.csPlain({3}), Program.RuntimeApi.csPlain({4}))")] public static extern void SetMinimapComponentPosition(string @name, string @alignX, string @alignY, object @pos, object @size);
        [Name("setMinimapIsRectangle")] public static extern void SetMinimapIsRectangle(bool @state);
        [Name("setMsPerGameMinute")] public static extern void SetMsPerGameMinute(double @milliseconds);
        [Name("setPackedStat")] public static extern dynamic SetPackedStat(double @index, double @value, double @characterSlot);
        [Name("setPackedStat")] public static extern dynamic SetPackedStat(double @index, double @value);
        [Name("setPackedStatBool")] public static extern dynamic SetPackedStatBool(double @index, bool @value, double @characterSlot);
        [Name("setPackedStatBool")] public static extern dynamic SetPackedStatBool(double @index, bool @value);
        [Template("Program.RuntimeApi.setPedDlcClothes(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4}, {5})")] public static extern void SetPedDlcClothes(object @ped, double @dlc, double @component, double @drawable, double @texture, double @palette);
        [Template("Program.RuntimeApi.setPedDlcClothes(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4})")] public static extern void SetPedDlcClothes(object @ped, double @dlc, double @component, double @drawable, double @texture);
        [Template("Program.RuntimeApi.setPedDlcProp(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3}, {4})")] public static extern void SetPedDlcProp(object @ped, double @dlc, double @component, double @drawable, double @texture);
        [Template("Program.RuntimeApi.setRotationVelocity(Program.RuntimeApi.csPlain({0}), {1}, {2}, {3})")] public static extern void SetRotationVelocity(object @entity, double @x, double @y, double @z);
        [Template("Program.RuntimeApi.setRotationVelocity(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern void SetRotationVelocity(object @entity, object @velocity);
        [Name("setStat")] public static extern dynamic SetStat(string @name, double @value, bool @save);
        [Name("setStat")] public static extern dynamic SetStat(string @name, double @value);
        [Name("setStatBool")] public static extern dynamic SetStatBool(string @name, bool @value, bool @save);
        [Name("setStatBool")] public static extern dynamic SetStatBool(string @name, bool @value);
        [Name("setStatFloat")] public static extern dynamic SetStatFloat(string @name, double @value, bool @save);
        [Name("setStatFloat")] public static extern dynamic SetStatFloat(string @name, double @value);
        [Template("Program.RuntimeApi.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}))")] public static extern bool SetStreamSyncedMeta(string @key, object @value);
        [Template("Program.RuntimeApi.setStreamSyncedMeta({0}, Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public static extern dynamic SetStreamSyncedMeta(string @key, object @value, object @options);
        [Name("setTimeout")] public static extern double SetTimeout(Action @callback, double @delayMs);
        [Name("setTimeout")] public static extern double SetTimeout(Action @callback);
        [Template("Program.RuntimeApi.setVoiceNonSpatialVolume(Program.RuntimeApi.csPlain({0}), {1})")] public static extern bool SetVoiceNonSpatialVolume(object @player, double @volume);
        [Template("Program.RuntimeApi.setVoiceSpatialVolume(Program.RuntimeApi.csPlain({0}), {1})")] public static extern bool SetVoiceSpatialVolume(object @player, double @volume);
        [Name("setWatermarkPosition")] public static extern void SetWatermarkPosition(double @position);
        [Name("setWeatherCycle")] public static extern void SetWeatherCycle(object[] @weathers, double[] @multipliers);
        [Name("setWeatherSyncActive")] public static extern void SetWeatherSyncActive(bool @active);
        [Name("showCursor")] public static extern void ShowCursor(bool @state);
        [Name("shutdownLoadingScreen")] public static extern void ShutdownLoadingScreen();
        [Name("streamCachePath")] public static extern string StreamCachePath(string @resourceName, string @path);
        [Name("streamUrl")] public static extern string StreamUrl(string @resourceName, string @path);
        [Name("stringToSHA256")] public static extern string StringToSHA256(string @value);
        [Name("takeScreenshot")] public static extern dynamic TakeScreenshot(bool @gameOnly);
        [Name("takeScreenshot")] public static extern dynamic TakeScreenshot();
        [Template("Program.RuntimeApi.takeScreenshotGameOnly(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic TakeScreenshotGameOnly(object @capture);
        [Name("takeScreenshotGameOnly")] public static extern dynamic TakeScreenshotGameOnly();
        [Name("time")] public static extern void Time(string @name);
        [Name("time")] public static extern void Time();
        [Name("timeEnd")] public static extern double TimeEnd(string @name);
        [Name("timeEnd")] public static extern double TimeEnd();
        [Name("toggleGameControls")] public static extern void ToggleGameControls(bool @state);
        [Name("toggleRmlControls")] public static extern void ToggleRmlControls(bool @state);
        [Name("toggleVoiceControls")] public static extern void ToggleVoiceControls(bool @enabled);
        [Template("Program.RuntimeApi.unloadModel(Program.RuntimeApi.csPlain({0}))")] public static extern void UnloadModel(object @model);
        [Name("unloadYtyp")] public static extern bool UnloadYtyp(string @path);
        [Template("Program.RuntimeApi.updateClipContext(Program.RuntimeApi.csPlain({0}))")] public static extern void UpdateClipContext(object @context);
        [Template("Program.RuntimeApi.waitForModel(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic WaitForModel(object @model, double @timeoutMs);
        [Template("Program.RuntimeApi.waitForModel(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic WaitForModel(object @model);
        [Name("worldToScreen")] public static extern dynamic WorldToScreen(double @x, double @y, double @z);
        [Template("Program.RuntimeApi.worldToScreen(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic WorldToScreen(object @point);
        [Name("worldToScreenAsync")] public static extern dynamic WorldToScreenAsync(double @x, double @y, double @z);
        [Template("Program.RuntimeApi.worldToScreenAsync(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic WorldToScreenAsync(object @point);
        [Template("Program.RuntimeApi.writeFile({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic WriteFile(string @path, object @data, string @encoding);
        [Template("Program.RuntimeApi.writeFile({0}, Program.RuntimeApi.csPlain({1}))")] public static extern dynamic WriteFile(string @path, object @data);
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

    [External, Name("Program.RuntimeApi.BaseObjectType")]
    public static class BaseObjectType
    {
        [Name("Audio")] public static extern double Audio { get; }
        [Name("AudioFilter")] public static extern double AudioFilter { get; }
        [Name("AudioOutput")] public static extern double AudioOutput { get; }
        [Name("AudioOutputAttached")] public static extern double AudioOutputAttached { get; }
        [Name("AudioOutputFrontend")] public static extern double AudioOutputFrontend { get; }
        [Name("AudioOutputWorld")] public static extern double AudioOutputWorld { get; }
        [Name("Blip")] public static extern double Blip { get; }
        [Name("Checkpoint")] public static extern double Checkpoint { get; }
        [Name("Colshape")] public static extern double Colshape { get; }
        [Name("ColShape")] public static extern double ColShape { get; }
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

    [External, Name("Program.RuntimeApi.ConfigFlag")]
    public static class ConfigFlag
    {
        [Name("DisableAutoWeaponSwap")] public static extern string DisableAutoWeaponSwap { get; }
        [Name("DisableEmissiveLightsRendering")] public static extern string DisableEmissiveLightsRendering { get; }
        [Name("DisableIdleCamera")] public static extern string DisableIdleCamera { get; }
        [Name("DisablePedPropKnockOff")] public static extern string DisablePedPropKnockOff { get; }
        [Name("DisableSPEnterVehicleClipset")] public static extern string DisableSPEnterVehicleClipset { get; }
        [Name("DisableVehicleEngineShutdownOnLeave")] public static extern string DisableVehicleEngineShutdownOnLeave { get; }
        [Name("ForceHideNightProps")] public static extern string ForceHideNightProps { get; }
        [Name("ForceRenderSnow")] public static extern string ForceRenderSnow { get; }
        [Name("ForceShowNightProps")] public static extern string ForceShowNightProps { get; }
        [Name("ForceVehicleTyreBurst")] public static extern string ForceVehicleTyreBurst { get; }
        [Name("SwapAllowHeadPropInVehicleFlag")] public static extern string SwapAllowHeadPropInVehicleFlag { get; }
    }

    [External, Name("Program.RuntimeApi.CookiePriority")]
    public static class CookiePriority
    {
        [Name("High")] public static extern string High { get; }
        [Name("Low")] public static extern string Low { get; }
        [Name("Medium")] public static extern string Medium { get; }
    }

    [External, Name("Program.RuntimeApi.CookieSameSite")]
    public static class CookieSameSite
    {
        [Name("LaxMode")] public static extern string LaxMode { get; }
        [Name("NoRestriction")] public static extern string NoRestriction { get; }
        [Name("StrictMode")] public static extern string StrictMode { get; }
    }

    [External, Name("Program.RuntimeApi.Discord")]
    public static class Discord
    {
        [Name("avatar")] public static extern string Avatar { get; }
        [Name("currentUser")] public static extern dynamic CurrentUser { get; }
        [Name("discriminator")] public static extern string Discriminator { get; }
        [Name("isReady")] public static extern bool IsReady { get; }
        [Name("ready")] public static extern bool Ready { get; }
        [Name("userID")] public static extern string UserID { get; }
        [Name("userName")] public static extern string UserName { get; }
        [Name("clearActivity")] public static extern void ClearActivity();
        [Name("getActivity")] public static extern dynamic GetActivity();
        [Template("Program.RuntimeApi.Discord.updateActivity(Program.RuntimeApi.csPlain({0}))")] public static extern void UpdateActivity(object @options);
    }

    [External, Name("Program.RuntimeApi.Event")]
    public static class Event
    {
        [Name("anyResourceError")] public static extern string AnyResourceError { get; }
        [Name("anyResourceStart")] public static extern string AnyResourceStart { get; }
        [Name("anyResourceStop")] public static extern string AnyResourceStop { get; }
        [Name("baseObjectCreate")] public static extern string BaseObjectCreate { get; }
        [Name("baseObjectRemove")] public static extern string BaseObjectRemove { get; }
        [Name("changedVehicleSeat")] public static extern string ChangedVehicleSeat { get; }
        [Name("connectionComplete")] public static extern string ConnectionComplete { get; }
        [Name("connectionQueue")] public static extern string ConnectionQueue { get; }
        [Name("connectionState")] public static extern string ConnectionState { get; }
        [Name("consoleCommand")] public static extern string ConsoleCommand { get; }
        [Name("disconnect")] public static extern string Disconnect { get; }
        [Name("discordActivityCleared")] public static extern string DiscordActivityCleared { get; }
        [Name("discordActivityUpdate")] public static extern string DiscordActivityUpdate { get; }
        [Name("discordDisconnect")] public static extern string DiscordDisconnect { get; }
        [Name("discordReady")] public static extern string DiscordReady { get; }
        [Name("discordUserChange")] public static extern string DiscordUserChange { get; }
        [Name("enteredVehicle")] public static extern string EnteredVehicle { get; }
        [Name("entityEnterColshape")] public static extern string EntityEnterColshape { get; }
        [Name("entityHitEntity")] public static extern string EntityHitEntity { get; }
        [Name("entityLeaveColshape")] public static extern string EntityLeaveColshape { get; }
        [Name("entityStreamIn")] public static extern string EntityStreamIn { get; }
        [Name("entityStreamOut")] public static extern string EntityStreamOut { get; }
        [Name("everyTick")] public static extern string EveryTick { get; }
        [Name("gameEntityCreate")] public static extern string GameEntityCreate { get; }
        [Name("gameEntityDestroy")] public static extern string GameEntityDestroy { get; }
        [Name("gamepadButtonDown")] public static extern string GamepadButtonDown { get; }
        [Name("gamepadButtonUp")] public static extern string GamepadButtonUp { get; }
        [Name("gamepadConnected")] public static extern string GamepadConnected { get; }
        [Name("gamepadDisconnected")] public static extern string GamepadDisconnected { get; }
        [Name("globalMetaChange")] public static extern string GlobalMetaChange { get; }
        [Name("globalSyncedMetaChange")] public static extern string GlobalSyncedMetaChange { get; }
        [Name("headshotBase64")] public static extern string HeadshotBase64 { get; }
        [Name("incomingDamage")] public static extern string IncomingDamage { get; }
        [Name("keydown")] public static extern string Keydown { get; }
        [Name("keyup")] public static extern string Keyup { get; }
        [Name("leftVehicle")] public static extern string LeftVehicle { get; }
        [Name("localeChange")] public static extern string LocaleChange { get; }
        [Name("localEntityFailed")] public static extern string LocalEntityFailed { get; }
        [Name("localMetaChange")] public static extern string LocalMetaChange { get; }
        [Name("localStorageError")] public static extern string LocalStorageError { get; }
        [Name("metaChange")] public static extern string MetaChange { get; }
        [Name("netOwnerChange")] public static extern string NetOwnerChange { get; }
        [Name("playerAnimationChange")] public static extern string PlayerAnimationChange { get; }
        [Name("playerBulletHit")] public static extern string PlayerBulletHit { get; }
        [Name("playerDeath")] public static extern string PlayerDeath { get; }
        [Name("playerDimensionChange")] public static extern string PlayerDimensionChange { get; }
        [Name("playerEnterCheckpoint")] public static extern string PlayerEnterCheckpoint { get; }
        [Name("playerEnterColShape")] public static extern string PlayerEnterColShape { get; }
        [Name("playerExitCheckpoint")] public static extern string PlayerExitCheckpoint { get; }
        [Name("playerExitColShape")] public static extern string PlayerExitColShape { get; }
        [Name("playerInteriorChange")] public static extern string PlayerInteriorChange { get; }
        [Name("playerSpawn")] public static extern string PlayerSpawn { get; }
        [Name("playerStartTalking")] public static extern string PlayerStartTalking { get; }
        [Name("playerStopTalking")] public static extern string PlayerStopTalking { get; }
        [Name("playerWeaponChange")] public static extern string PlayerWeaponChange { get; }
        [Name("playerWeaponShoot")] public static extern string PlayerWeaponShoot { get; }
        [Name("removeEntity")] public static extern string RemoveEntity { get; }
        [Name("resourceError")] public static extern string ResourceError { get; }
        [Name("resourceStart")] public static extern string ResourceStart { get; }
        [Name("resourceStop")] public static extern string ResourceStop { get; }
        [Name("spawned")] public static extern string Spawned { get; }
        [Name("startEnteringVehicle")] public static extern string StartEnteringVehicle { get; }
        [Name("startLeavingVehicle")] public static extern string StartLeavingVehicle { get; }
        [Name("streamChanged")] public static extern string StreamChanged { get; }
        [Name("streamMounted")] public static extern string StreamMounted { get; }
        [Name("streamSyncedMetaChange")] public static extern string StreamSyncedMetaChange { get; }
        [Name("syncedMetaChange")] public static extern string SyncedMetaChange { get; }
        [Name("taskChange")] public static extern string TaskChange { get; }
        [Name("virtualEntityPositionChange")] public static extern string VirtualEntityPositionChange { get; }
        [Name("virtualEntityStreamIn")] public static extern string VirtualEntityStreamIn { get; }
        [Name("virtualEntityStreamOut")] public static extern string VirtualEntityStreamOut { get; }
        [Name("voiceChannelChange")] public static extern string VoiceChannelChange { get; }
        [Name("voiceChannelCreate")] public static extern string VoiceChannelCreate { get; }
        [Name("voiceChannelDestroy")] public static extern string VoiceChannelDestroy { get; }
        [Name("voiceConnection")] public static extern string VoiceConnection { get; }
        [Name("voicePushToTalk")] public static extern string VoicePushToTalk { get; }
        [Name("weaponDamage")] public static extern string WeaponDamage { get; }
        [Name("webViewDestroyed")] public static extern string WebViewDestroyed { get; }
        [Name("windowFocusChange")] public static extern string WindowFocusChange { get; }
        [Name("windowResolutionChange")] public static extern string WindowResolutionChange { get; }
        [Name("worldObjectPositionChange")] public static extern string WorldObjectPositionChange { get; }
        [Name("worldObjectStreamIn")] public static extern string WorldObjectStreamIn { get; }
        [Name("worldObjectStreamOut")] public static extern string WorldObjectStreamOut { get; }
    }

    [External, Name("Program.RuntimeApi.File")]
    public static class File
    {
        [Name("delete")] public static extern dynamic Delete(string @path);
        [Name("exists")] public static extern dynamic Exists(string @path);
        [Name("read")] public static extern dynamic Read(string @path, string @encoding);
        [Name("read")] public static extern dynamic Read(string @path);
        [Name("resolvePath")] public static extern string ResolvePath(string @path);
        [Template("Program.RuntimeApi.File.write({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic Write(string @path, object @data, string @encoding);
        [Template("Program.RuntimeApi.File.write({0}, Program.RuntimeApi.csPlain({1}))")] public static extern dynamic Write(string @path, object @data);
    }

    [External, Name("Program.RuntimeApi.FileEncoding")]
    public static class FileEncoding
    {
        [Name("Binary")] public static extern string Binary { get; }
        [Name("Utf16")] public static extern string Utf16 { get; }
        [Name("Utf8")] public static extern string Utf8 { get; }
    }

    [External, Name("Program.RuntimeApi.FocusData")]
    public static class FocusData
    {
        [Name("focusOverrideEntity")] public static extern dynamic FocusOverrideEntity { get; }
        [Name("focusOverrideOffset")] public static extern dynamic FocusOverrideOffset { get; }
        [Name("focusOverridePos")] public static extern dynamic FocusOverridePos { get; }
        [Name("isFocusOverridden")] public static extern bool IsFocusOverridden { get; }
        [Name("isFocusOverriden")] public static extern bool IsFocusOverriden { get; }
        [Name("clearFocus")] public static extern void ClearFocus();
        [Template("Program.RuntimeApi.FocusData.overrideFocus(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern void OverrideFocus(object @target, object @offset);
        [Template("Program.RuntimeApi.FocusData.overrideFocus(Program.RuntimeApi.csPlain({0}))")] public static extern void OverrideFocus(object @target);
    }

    [External, Name("Program.RuntimeApi.GameFont")]
    public static class GameFont
    {
        [Name("ChaletComprimeCologne")] public static extern double ChaletComprimeCologne { get; }
        [Name("ChaletLondon")] public static extern double ChaletLondon { get; }
        [Name("CharletComprimeColonge")] public static extern double CharletComprimeColonge { get; }
        [Name("HouseScript")] public static extern double HouseScript { get; }
        [Name("Monospace")] public static extern double Monospace { get; }
        [Name("Pricedown")] public static extern double Pricedown { get; }
    }

    [External, Name("Program.RuntimeApi.GamepadButton")]
    public static class GamepadButton
    {
        [Name("A")] public static extern double A { get; }
        [Name("B")] public static extern double B { get; }
        [Name("Back")] public static extern double Back { get; }
        [Name("DPadDown")] public static extern double DPadDown { get; }
        [Name("DPadLeft")] public static extern double DPadLeft { get; }
        [Name("DPadRight")] public static extern double DPadRight { get; }
        [Name("DPadUp")] public static extern double DPadUp { get; }
        [Name("L3")] public static extern double L3 { get; }
        [Name("LB")] public static extern double LB { get; }
        [Name("LT")] public static extern double LT { get; }
        [Name("R3")] public static extern double R3 { get; }
        [Name("RB")] public static extern double RB { get; }
        [Name("RT")] public static extern double RT { get; }
        [Name("Start")] public static extern double Start { get; }
        [Name("X")] public static extern double X { get; }
        [Name("Y")] public static extern double Y { get; }
    }

    [External, Name("Program.RuntimeApi.Http")]
    public static class Http
    {
        [Name("get")] public static extern dynamic Get(string @pathOrUrl);
        [Name("getJson")] public static extern dynamic GetJson(string @pathOrUrl);
    }

    [External, Name("Program.RuntimeApi.Key")]
    public static class Key
    {
        public static extern double Char45 { [Template("Program.RuntimeApi.Key[\"-\"]")] get; }
        public static extern double Char44 { [Template("Program.RuntimeApi.Key[\",\"]")] get; }
        public static extern double Char59 { [Template("Program.RuntimeApi.Key[\";\"]")] get; }
        public static extern double Char46 { [Template("Program.RuntimeApi.Key[\".\"]")] get; }
        public static extern double Char39 { [Template("Program.RuntimeApi.Key[\"'\"]")] get; }
        public static extern double Char91 { [Template("Program.RuntimeApi.Key[\"[\"]")] get; }
        public static extern double Char93 { [Template("Program.RuntimeApi.Key[\"]\"]")] get; }
        public static extern double Char47 { [Template("Program.RuntimeApi.Key[\"/\"]")] get; }
        public static extern double Char92 { [Template("Program.RuntimeApi.Key[\"\\\\\"]")] get; }
        public static extern double Char96 { [Template("Program.RuntimeApi.Key[\"`\"]")] get; }
        public static extern double Char61 { [Template("Program.RuntimeApi.Key[\"=\"]")] get; }
        public static extern double Char126 { [Template("Program.RuntimeApi.Key[\"~\"]")] get; }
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
        [Name("NumLock")] public static extern double NumLock { get; }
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
        [Name("ScrollLock")] public static extern double ScrollLock { get; }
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

    [External, Name("Program.RuntimeApi.KeyCode")]
    public static class KeyCode
    {
        public static extern double Char45 { [Template("Program.RuntimeApi.KeyCode[\"-\"]")] get; }
        public static extern double Char44 { [Template("Program.RuntimeApi.KeyCode[\",\"]")] get; }
        public static extern double Char59 { [Template("Program.RuntimeApi.KeyCode[\";\"]")] get; }
        public static extern double Char46 { [Template("Program.RuntimeApi.KeyCode[\".\"]")] get; }
        public static extern double Char39 { [Template("Program.RuntimeApi.KeyCode[\"'\"]")] get; }
        public static extern double Char91 { [Template("Program.RuntimeApi.KeyCode[\"[\"]")] get; }
        public static extern double Char93 { [Template("Program.RuntimeApi.KeyCode[\"]\"]")] get; }
        public static extern double Char47 { [Template("Program.RuntimeApi.KeyCode[\"/\"]")] get; }
        public static extern double Char92 { [Template("Program.RuntimeApi.KeyCode[\"\\\\\"]")] get; }
        public static extern double Char96 { [Template("Program.RuntimeApi.KeyCode[\"`\"]")] get; }
        public static extern double Char61 { [Template("Program.RuntimeApi.KeyCode[\"=\"]")] get; }
        public static extern double Char126 { [Template("Program.RuntimeApi.KeyCode[\"~\"]")] get; }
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
        [Name("NumLock")] public static extern double NumLock { get; }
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
        [Name("ScrollLock")] public static extern double ScrollLock { get; }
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

    [External, Name("Program.RuntimeApi.LicenseType")]
    public static class LicenseType
    {
        [Name("Epic")] public static extern double Epic { get; }
        [Name("None")] public static extern double None { get; }
        [Name("Rockstar")] public static extern double Rockstar { get; }
        [Name("Steam")] public static extern double Steam { get; }
        [Name("Xbox")] public static extern double Xbox { get; }
    }

    [External, Name("Program.RuntimeApi.LocalStorage")]
    public static class LocalStorage
    {
        [Name("isReady")] public static extern bool IsReady { get; }
        [Name("clear")] public static extern void Clear();
        [Name("delete")] public static extern void Delete(string @key);
        [Name("deleteAll")] public static extern void DeleteAll();
        [Name("get")] public static extern dynamic Get(string @key);
        [Name("has")] public static extern bool Has(string @key);
        [Name("ready")] public static extern dynamic Ready();
        [Name("remove")] public static extern void Remove(string @key);
        [Name("save")] public static extern bool Save();
        [Template("Program.RuntimeApi.LocalStorage.set({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void Set(string @key, object @value);
    }

    [External, Name("Program.RuntimeApi.Locale")]
    public static class Locale
    {
        [Name("Arabic")] public static extern string Arabic { get; }
        [Name("Belarusian")] public static extern string Belarusian { get; }
        [Name("BrazilianPortuguese")] public static extern string BrazilianPortuguese { get; }
        [Name("ChineseSimplified")] public static extern string ChineseSimplified { get; }
        [Name("ChineseTraditional")] public static extern string ChineseTraditional { get; }
        [Name("Czech")] public static extern string Czech { get; }
        [Name("English")] public static extern string English { get; }
        [Name("Farsi")] public static extern string Farsi { get; }
        [Name("French")] public static extern string French { get; }
        [Name("German")] public static extern string German { get; }
        [Name("Hebrew")] public static extern string Hebrew { get; }
        [Name("Hindi")] public static extern string Hindi { get; }
        [Name("Hungarian")] public static extern string Hungarian { get; }
        [Name("Indonesian")] public static extern string Indonesian { get; }
        [Name("Italian")] public static extern string Italian { get; }
        [Name("Latvian")] public static extern string Latvian { get; }
        [Name("Lithuanian")] public static extern string Lithuanian { get; }
        [Name("Malayalam")] public static extern string Malayalam { get; }
        [Name("NorwegianBokmal")] public static extern string NorwegianBokmal { get; }
        [Name("NorwegianNynorsk")] public static extern string NorwegianNynorsk { get; }
        [Name("Polish")] public static extern string Polish { get; }
        [Name("Portugese")] public static extern string Portugese { get; }
        [Name("Romanian")] public static extern string Romanian { get; }
        [Name("Russian")] public static extern string Russian { get; }
        [Name("Serbian")] public static extern string Serbian { get; }
        [Name("Slovak")] public static extern string Slovak { get; }
        [Name("Spanish")] public static extern string Spanish { get; }
        [Name("Tamil")] public static extern string Tamil { get; }
        [Name("Telugu")] public static extern string Telugu { get; }
        [Name("Thai")] public static extern string Thai { get; }
        [Name("Turkish")] public static extern string Turkish { get; }
        [Name("Ukrainian")] public static extern string Ukrainian { get; }
    }

    [External, Name("Program.RuntimeApi.MValue")]
    public static class MValue
    {
        public delegate dynamic ListCall(params object[] @items);
        public static extern ListCall List { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.MValue, 'list')")] get; }
        [Template("Program.RuntimeApi.MValue.bool(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Bool(object @value);
        [Template("Program.RuntimeApi.MValue.byteArray(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic ByteArray(object @data);
        [Template("Program.RuntimeApi.MValue.dict(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Dict(object @object);
        [Name("double")] public static extern dynamic Double(double @value);
        [Name("entity")] public static extern dynamic Entity(double @entityType, double @id);
        [Template("Program.RuntimeApi.MValue.from(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic From(object @value);
        [Name("int")] public static extern dynamic Int(double @value);
        [Name("nil")] public static extern dynamic Nil();
        [Name("rgba")] public static extern dynamic Rgba(double @r, double @g, double @b, double @a);
        [Name("rgba")] public static extern dynamic Rgba(double @r, double @g, double @b);
        [Template("Program.RuntimeApi.MValue.string(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic String(object @value);
        [Template("Program.RuntimeApi.MValue.to(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic To(object @value);
        [Name("uint")] public static extern dynamic Uint(double @value);
        [Name("vector3")] public static extern dynamic Vector3(double @x, double @y, double @z);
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

    [External, Name("Program.RuntimeApi.Permission")]
    public static class Permission
    {
        [Name("All")] public static extern double All { get; }
        [Name("Clipboard")] public static extern double Clipboard { get; }
        [Name("CLIPBOARD_ACCESS")] public static extern double CLIPBOARD_ACCESS { get; }
        [Name("EXTENDED_VOICE_API")] public static extern double EXTENDED_VOICE_API { get; }
        [Name("Microphone")] public static extern double Microphone { get; }
        [Name("None")] public static extern double None { get; }
        [Name("NONE")] public static extern double NONE { get; }
        [Name("SCREEN_CAPTURE")] public static extern double SCREEN_CAPTURE { get; }
        [Name("ScreenCapture")] public static extern double ScreenCapture { get; }
        [Name("WebRTC")] public static extern double WebRTC { get; }
        [Name("WEBRTC")] public static extern double WEBRTC { get; }
    }

    [External, Name("Program.RuntimeApi.PermissionState")]
    public static class PermissionState
    {
        [Name("Allowed")] public static extern double Allowed { get; }
        [Name("Denied")] public static extern double Denied { get; }
        [Name("Failed")] public static extern double Failed { get; }
        [Name("Unspecified")] public static extern double Unspecified { get; }
    }

    [External, Name("Program.RuntimeApi.Rendering")]
    public static class Rendering
    {
        [Template("Program.RuntimeApi.Rendering.drawSphere(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), {3})")] public static extern void DrawSphere(object @center, double @radius, object @color, double @segments);
        [Template("Program.RuntimeApi.Rendering.drawSphere(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public static extern void DrawSphere(object @center, double @radius, object @color);
        [Template("Program.RuntimeApi.Rendering.drawSphere(Program.RuntimeApi.csPlain({0}), {1})")] public static extern void DrawSphere(object @center, double @radius);
        [Name("setDepthtesting")] public static extern void SetDepthtesting(bool @enabled);
    }

    [External, Name("Program.RuntimeApi.Seat")]
    public static class Seat
    {
        public const string Value1 = "Driver";
        [Name("Driver")] public static extern double Driver { get; }
    }

    [External, Name("Program.RuntimeApi.StatName")]
    public static class StatName
    {
        [Name("Flying")] public static extern string Flying { get; }
        [Name("LungCapacity")] public static extern string LungCapacity { get; }
        [Name("Shooting")] public static extern string Shooting { get; }
        [Name("Stamina")] public static extern string Stamina { get; }
        [Name("Stealth")] public static extern string Stealth { get; }
        [Name("Strength")] public static extern string Strength { get; }
        [Name("Wheelie")] public static extern string Wheelie { get; }
    }

    [External, Name("Program.RuntimeApi.TextAlign")]
    public static class TextAlign
    {
        [Name("Center")] public static extern double Center { get; }
        [Name("Left")] public static extern double Left { get; }
        [Name("Right")] public static extern double Right { get; }
        [Name("Rigth")] public static extern double Rigth { get; }
    }

    [External, Name("Program.RuntimeApi.TextLabelAlignment")]
    public static class TextLabelAlignment
    {
        [Name("Center")] public static extern double Center { get; }
        [Name("Justify")] public static extern double Justify { get; }
        [Name("Left")] public static extern double Left { get; }
        [Name("Right")] public static extern double Right { get; }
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
        [Name("Keybind")] public static extern dynamic Keybind { get; }
        [Name("Marker")] public static extern dynamic Marker { get; }
        [Name("NextTick")] public static extern dynamic NextTick { get; }
        [Name("Timeout")] public static extern dynamic Timeout { get; }
        [Name("Timer")] public static extern dynamic Timer { get; }
        [Template("Program.RuntimeApi.Utils.add(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic Add(object @a, object @b);
        [Template("Program.RuntimeApi.Utils.assert(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic Assert(object @condition, string @message);
        [Template("Program.RuntimeApi.Utils.assert(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Assert(object @condition);
        [Name("clamp")] public static extern double Clamp(double @value, double @min, double @max);
        [Template("Program.RuntimeApi.Utils.cross(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic Cross(object @a, object @b);
        [Name("degToRad")] public static extern double DegToRad(double @degrees);
        [Template("Program.RuntimeApi.Utils.distance(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern double Distance(object @a, object @b);
        [Template("Program.RuntimeApi.Utils.divide(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic Divide(object @v, double @scalar);
        [Template("Program.RuntimeApi.Utils.dot(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern double Dot(object @a, object @b);
        [Template("Program.RuntimeApi.Utils.drawText2d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6}, {7})")] public static extern dynamic DrawText2d(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow, double @align);
        [Template("Program.RuntimeApi.Utils.drawText2d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6})")] public static extern dynamic DrawText2d(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow);
        [Template("Program.RuntimeApi.Utils.drawText2d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5})")] public static extern dynamic DrawText2d(string @text, object @pos, double @font, double @scale, object @color, bool @outline);
        [Template("Program.RuntimeApi.Utils.drawText2d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}))")] public static extern dynamic DrawText2d(string @text, object @pos, double @font, double @scale, object @color);
        [Template("Program.RuntimeApi.Utils.drawText2d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern dynamic DrawText2d(string @text, object @pos, double @font, double @scale);
        [Template("Program.RuntimeApi.Utils.drawText2d({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic DrawText2d(string @text, object @pos, double @font);
        [Template("Program.RuntimeApi.Utils.drawText2d({0}, Program.RuntimeApi.csPlain({1}))")] public static extern dynamic DrawText2d(string @text, object @pos);
        [Name("drawText2d")] public static extern dynamic DrawText2d(string @text);
        [Template("Program.RuntimeApi.Utils.drawText2dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6}, {7})")] public static extern void DrawText2dThisFrame(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow, double @align);
        [Template("Program.RuntimeApi.Utils.drawText2dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6})")] public static extern void DrawText2dThisFrame(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow);
        [Template("Program.RuntimeApi.Utils.drawText2dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5})")] public static extern void DrawText2dThisFrame(string @text, object @pos, double @font, double @scale, object @color, bool @outline);
        [Template("Program.RuntimeApi.Utils.drawText2dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}))")] public static extern void DrawText2dThisFrame(string @text, object @pos, double @font, double @scale, object @color);
        [Template("Program.RuntimeApi.Utils.drawText2dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern void DrawText2dThisFrame(string @text, object @pos, double @font, double @scale);
        [Template("Program.RuntimeApi.Utils.drawText2dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern void DrawText2dThisFrame(string @text, object @pos, double @font);
        [Template("Program.RuntimeApi.Utils.drawText2dThisFrame({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void DrawText2dThisFrame(string @text, object @pos);
        [Name("drawText2dThisFrame")] public static extern void DrawText2dThisFrame(string @text);
        [Template("Program.RuntimeApi.Utils.drawText3d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6}, {7})")] public static extern dynamic DrawText3d(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow, double @align);
        [Template("Program.RuntimeApi.Utils.drawText3d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6})")] public static extern dynamic DrawText3d(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow);
        [Template("Program.RuntimeApi.Utils.drawText3d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5})")] public static extern dynamic DrawText3d(string @text, object @pos, double @font, double @scale, object @color, bool @outline);
        [Template("Program.RuntimeApi.Utils.drawText3d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}))")] public static extern dynamic DrawText3d(string @text, object @pos, double @font, double @scale, object @color);
        [Template("Program.RuntimeApi.Utils.drawText3d({0}, Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern dynamic DrawText3d(string @text, object @pos, double @font, double @scale);
        [Template("Program.RuntimeApi.Utils.drawText3d({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern dynamic DrawText3d(string @text, object @pos, double @font);
        [Template("Program.RuntimeApi.Utils.drawText3d({0}, Program.RuntimeApi.csPlain({1}))")] public static extern dynamic DrawText3d(string @text, object @pos);
        [Name("drawText3d")] public static extern dynamic DrawText3d(string @text);
        [Template("Program.RuntimeApi.Utils.drawText3dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6}, {7})")] public static extern void DrawText3dThisFrame(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow, double @align);
        [Template("Program.RuntimeApi.Utils.drawText3dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5}, {6})")] public static extern void DrawText3dThisFrame(string @text, object @pos, double @font, double @scale, object @color, bool @outline, bool @dropShadow);
        [Template("Program.RuntimeApi.Utils.drawText3dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}), {5})")] public static extern void DrawText3dThisFrame(string @text, object @pos, double @font, double @scale, object @color, bool @outline);
        [Template("Program.RuntimeApi.Utils.drawText3dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3}, Program.RuntimeApi.csPlain({4}))")] public static extern void DrawText3dThisFrame(string @text, object @pos, double @font, double @scale, object @color);
        [Template("Program.RuntimeApi.Utils.drawText3dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2}, {3})")] public static extern void DrawText3dThisFrame(string @text, object @pos, double @font, double @scale);
        [Template("Program.RuntimeApi.Utils.drawText3dThisFrame({0}, Program.RuntimeApi.csPlain({1}), {2})")] public static extern void DrawText3dThisFrame(string @text, object @pos, double @font);
        [Template("Program.RuntimeApi.Utils.drawText3dThisFrame({0}, Program.RuntimeApi.csPlain({1}))")] public static extern void DrawText3dThisFrame(string @text, object @pos);
        [Name("drawText3dThisFrame")] public static extern void DrawText3dThisFrame(string @text);
        [Template("Program.RuntimeApi.Utils.getClosestObject(Program.RuntimeApi.csPlain({0}))")] public static extern GameObject GetClosestObject(object @options);
        [Name("getClosestObject")] public static extern GameObject GetClosestObject();
        [Template("Program.RuntimeApi.Utils.getClosestPlayer(Program.RuntimeApi.csPlain({0}))")] public static extern Player GetClosestPlayer(object @options);
        [Name("getClosestPlayer")] public static extern Player GetClosestPlayer();
        [Template("Program.RuntimeApi.Utils.getClosestVehicle(Program.RuntimeApi.csPlain({0}))")] public static extern VehicleRef GetClosestVehicle(object @options);
        [Name("getClosestVehicle")] public static extern VehicleRef GetClosestVehicle();
        [Template("Program.RuntimeApi.Utils.getClosestVirtualEntity(Program.RuntimeApi.csPlain({0}))")] public static extern VirtualEntity GetClosestVirtualEntity(object @options);
        [Name("getClosestVirtualEntity")] public static extern VirtualEntity GetClosestVirtualEntity();
        [Template("Program.RuntimeApi.Utils.getClosestWorldObject(Program.RuntimeApi.csPlain({0}))")] public static extern LocalObject GetClosestWorldObject(object @options);
        [Name("getClosestWorldObject")] public static extern LocalObject GetClosestWorldObject();
        [Name("getEntitiesInDimension")] public static extern dynamic[] GetEntitiesInDimension(double @dimension);
        [Name("getObjectsInDimension")] public static extern GameObject[] GetObjectsInDimension(double @dimension);
        [Name("getPedsInDimension")] public static extern dynamic[] GetPedsInDimension(double @dimension);
        [Name("getPlayersInDimension")] public static extern Player[] GetPlayersInDimension(double @dimension);
        [Name("getVehiclesInDimension")] public static extern VehicleRef[] GetVehiclesInDimension(double @dimension);
        [Template("Program.RuntimeApi.Utils.inspect(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern string Inspect(object @value, object @options);
        [Template("Program.RuntimeApi.Utils.inspect(Program.RuntimeApi.csPlain({0}))")] public static extern string Inspect(object @value);
        [Template("Program.RuntimeApi.Utils.isNaN(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsNaN(object @value);
        [Name("lerp")] public static extern double Lerp(double @a, double @b, double @t);
        [Template("Program.RuntimeApi.Utils.loadMapArea(Program.RuntimeApi.csPlain({0}), {1}, {2})")] public static extern dynamic LoadMapArea(object @pos, double @radius, double @timeoutMs);
        [Template("Program.RuntimeApi.Utils.loadMapArea(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic LoadMapArea(object @pos, double @radius);
        [Template("Program.RuntimeApi.Utils.loadMapArea(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic LoadMapArea(object @pos);
        [Template("Program.RuntimeApi.Utils.mul(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic Mul(object @v, double @scalar);
        [Template("Program.RuntimeApi.Utils.neg(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Neg(object @v);
        [Template("Program.RuntimeApi.Utils.normalize(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Normalize(object @v);
        [Name("radToDeg")] public static extern double RadToDeg(double @radians);
        [Name("randomInt")] public static extern double RandomInt(double @min, double @max);
        [Template("Program.RuntimeApi.Utils.registerPedheadshot3Base64(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic RegisterPedheadshot3Base64(object @ped);
        [Template("Program.RuntimeApi.Utils.registerPedheadshotBase64(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic RegisterPedheadshotBase64(object @ped);
        [Template("Program.RuntimeApi.Utils.registerPedheadshotTransparentBase64(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic RegisterPedheadshotTransparentBase64(object @ped);
        [Name("requestAnimDict")] public static extern dynamic RequestAnimDict(string @name, double @timeoutMs);
        [Name("requestAnimDict")] public static extern dynamic RequestAnimDict(string @name);
        [Name("requestAnimSet")] public static extern dynamic RequestAnimSet(string @name, double @timeoutMs);
        [Name("requestAnimSet")] public static extern dynamic RequestAnimSet(string @name);
        [Name("requestClipSet")] public static extern dynamic RequestClipSet(string @name, double @timeoutMs);
        [Name("requestClipSet")] public static extern dynamic RequestClipSet(string @name);
        [Name("requestCutscene")] public static extern dynamic RequestCutscene(string @name, double @flags, double @timeoutMs);
        [Name("requestCutscene")] public static extern dynamic RequestCutscene(string @name, double @flags);
        [Name("requestCutscene")] public static extern dynamic RequestCutscene(string @name);
        [Template("Program.RuntimeApi.Utils.requestModel(Program.RuntimeApi.csPlain({0}), {1})")] public static extern dynamic RequestModel(object @model, double @timeoutMs);
        [Template("Program.RuntimeApi.Utils.requestModel(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic RequestModel(object @model);
        [Template("Program.RuntimeApi.Utils.squaredDistance(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern double SquaredDistance(object @a, object @b);
        [Template("Program.RuntimeApi.Utils.sub(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public static extern dynamic Sub(object @a, object @b);
        [Template("Program.RuntimeApi.Utils.vectorLength(Program.RuntimeApi.csPlain({0}))")] public static extern double VectorLength(object @v);
        [Name("wait")] public static extern dynamic Wait(double @milliseconds);
        [Name("wait")] public static extern dynamic Wait();
        [Name("waitFor")] public static extern dynamic WaitFor(Func<dynamic> @predicate, double @timeoutMs);
        [Name("waitFor")] public static extern dynamic WaitFor(Func<dynamic> @predicate);
    }

    [External, Name("Program.RuntimeApi.VehicleIndicatorLights")]
    public static class VehicleIndicatorLights
    {
        [Name("BlinkLeft")] public static extern double BlinkLeft { get; }
        [Name("BlinkPermBoth")] public static extern double BlinkPermBoth { get; }
        [Name("BlinkRight")] public static extern double BlinkRight { get; }
        [Name("Interior")] public static extern double Interior { get; }
        [Name("None")] public static extern double None { get; }
        [Name("StaticBoth")] public static extern double StaticBoth { get; }
    }

    [External, Name("Program.RuntimeApi.VehicleLockState")]
    public static class VehicleLockState
    {
        [Name("CanBeBrokenInto")] public static extern double CanBeBrokenInto { get; }
        [Name("CanBeBrokenIntoPersist")] public static extern double CanBeBrokenIntoPersist { get; }
        [Name("CannotBeTriedToEnter")] public static extern double CannotBeTriedToEnter { get; }
        [Name("ForceDoorsShut")] public static extern double ForceDoorsShut { get; }
        [Name("InitiallyLocked")] public static extern double InitiallyLocked { get; }
        [Name("Locked")] public static extern double Locked { get; }
        [Name("LockedCanBeDamaged")] public static extern double LockedCanBeDamaged { get; }
        [Name("LockedForPlayer")] public static extern double LockedForPlayer { get; }
        [Name("LockoutPlayerOnly")] public static extern double LockoutPlayerOnly { get; }
        [Name("LockPlayerInside")] public static extern double LockPlayerInside { get; }
        [Name("None")] public static extern double None { get; }
        [Name("StickPlayerInside")] public static extern double StickPlayerInside { get; }
        [Name("Unlocked")] public static extern double Unlocked { get; }
    }

    [External, Name("Program.RuntimeApi.Voice")]
    public static class Voice
    {
        [Name("activationKey")] public static extern double ActivationKey { get; }
        [Name("activationLevel")] public static extern double ActivationLevel { get; set; }
        [Name("activeChannel")] public static extern double ActiveChannel { get; }
        [Name("activityInputEnabled")] public static extern bool ActivityInputEnabled { get; set; }
        [Name("inputDevice")] public static extern string InputDevice { get; set; }
        [Name("inputMuted")] public static extern bool InputMuted { get; }
        [Name("muteInput")] public static extern bool MuteInput { get; set; }
        [Name("noiseSuppressionEnabled")] public static extern bool NoiseSuppressionEnabled { get; set; }
        [Name("pushToTalk")] public static extern bool PushToTalk { get; }
        [Name("voiceControlsEnabled")] public static extern bool VoiceControlsEnabled { get; }
        [Name("volume")] public static extern double Volume { get; set; }
        [Name("clearLocallyMuted")] public static extern void ClearLocallyMuted();
        [Name("getAvailableInputDevices")] public static extern dynamic[] GetAvailableInputDevices();
        [Name("getChannel")] public static extern VoiceChannel GetChannel(double @channelId);
        [Name("getChannel")] public static extern VoiceChannel GetChannel();
        [Name("getPlayersInChannel")] public static extern Player[] GetPlayersInChannel(double @channelId);
        [Name("getPlayersInChannel")] public static extern Player[] GetPlayersInChannel();
        [Template("Program.RuntimeApi.Voice.isPlayerLocallyMuted(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsPlayerLocallyMuted(object @player);
        [Template("Program.RuntimeApi.Voice.isPlayerMuted(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsPlayerMuted(object @player);
        [Template("Program.RuntimeApi.Voice.isPlayerTalking(Program.RuntimeApi.csPlain({0}))")] public static extern bool IsPlayerTalking(object @player);
        [Template("Program.RuntimeApi.Voice.mutePlayer(Program.RuntimeApi.csPlain({0}))")] public static extern void MutePlayer(object @player);
        [Name("toggleInput")] public static extern void ToggleInput(bool @enabled);
        [Template("Program.RuntimeApi.Voice.unmutePlayer(Program.RuntimeApi.csPlain({0}))")] public static extern void UnmutePlayer(object @player);
    }

    [External, Name("Program.RuntimeApi.VoiceConnectionState")]
    public static class VoiceConnectionState
    {
        [Name("Connected")] public static extern double Connected { get; }
        [Name("Connecting")] public static extern double Connecting { get; }
        [Name("Disconnected")] public static extern double Disconnected { get; }
    }

    [External, Name("Program.RuntimeApi.WatermarkPosition")]
    public static class WatermarkPosition
    {
        [Name("BottomCenter")] public static extern double BottomCenter { get; }
        [Name("BottomRight")] public static extern double BottomRight { get; }
        [Name("TopCenter")] public static extern double TopCenter { get; }
        [Name("TopLeft")] public static extern double TopLeft { get; }
        [Name("TopRight")] public static extern double TopRight { get; }
    }

    [External, Name("Program.RuntimeApi.WebSocketReadyState")]
    public static class WebSocketReadyState
    {
        [Name("Closed")] public static extern double Closed { get; }
        [Name("CLOSED")] public static extern double CLOSED { get; }
        [Name("Closing")] public static extern double Closing { get; }
        [Name("CLOSING")] public static extern double CLOSING { get; }
        [Name("Connecting")] public static extern double Connecting { get; }
        [Name("CONNECTING")] public static extern double CONNECTING { get; }
        [Name("Open")] public static extern double Open { get; }
        [Name("OPEN")] public static extern double OPEN { get; }
    }

    [External, Name("Program.RuntimeApi.console")]
    public static class GameConsole
    {
        [Name("access")] public static extern string Access { get; }
        [Template("Program.RuntimeApi.console.addCommand(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csHandler({1}))")] public static extern void AddCommand(object @options, Delegate @handler);
        [Name("removeCommand")] public static extern bool RemoveCommand(string @name);
    }

    [External, Name("Program.RuntimeApi.game")]
    public static class Game
    {
        public delegate dynamic InvokeCall(object @native, params object[] @args);
        public static extern InvokeCall Invoke { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invoke')")] get; }
        public delegate dynamic InvokeAsyncCall(object @native, params object[] @args);
        public static extern InvokeAsyncCall InvokeAsync { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invokeAsync')")] get; }
        public delegate dynamic InvokeFloatCall(object @native, params object[] @args);
        public static extern InvokeFloatCall InvokeFloat { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invokeFloat')")] get; }
        public delegate dynamic InvokeFloatAsyncCall(object @native, params object[] @args);
        public static extern InvokeFloatAsyncCall InvokeFloatAsync { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invokeFloatAsync')")] get; }
        public delegate dynamic InvokeStringCall(object @native, params object[] @args);
        public static extern InvokeStringCall InvokeString { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invokeString')")] get; }
        public delegate dynamic InvokeStringAsyncCall(object @native, params object[] @args);
        public static extern InvokeStringAsyncCall InvokeStringAsync { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invokeStringAsync')")] get; }
        public delegate dynamic InvokeVector3Call(object @native, params object[] @args);
        public static extern InvokeVector3Call InvokeVector3 { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invokeVector3')")] get; }
        public delegate dynamic InvokeVector3AsyncCall(object @native, params object[] @args);
        public static extern InvokeVector3AsyncCall InvokeVector3Async { [Template("Program.RuntimeApi.csSend(Program.RuntimeApi.game, 'invokeVector3Async')")] get; }
        [Template("Program.RuntimeApi.game.joaat(Program.RuntimeApi.csPlain({0}))")] public static extern dynamic Joaat(object @text);
    }

    [External, Name("Program.RuntimeApi.AreaBlip")]
    public class AreaBlip
    {
        [Template("{0}")] public static extern implicit operator BaseObject(AreaBlip value);
        [Template("{0}")] public static extern implicit operator WorldObject(AreaBlip value);
        [Template("{0}")] public static extern implicit operator Blip(AreaBlip value);
        public extern AreaBlip(double @x, double @y, double @z, double @width, double @height);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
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
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; }
        [Name("isHiddenOnLegend")] public extern bool IsHiddenOnLegend { get; set; }
        [Name("isMinimalOnEdge")] public extern bool IsMinimalOnEdge { get; set; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isShortHeightThreshold")] public extern bool IsShortHeightThreshold { get; set; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("name")] public extern string Name { get; set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("refCount")] public extern double RefCount { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern double RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("secondaryColor")] public extern dynamic SecondaryColor { get; [Template("{this}.secondaryColor = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("useHeightIndicatorOnEdge")] public extern bool UseHeightIndicatorOnEdge { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.Audio")]
    public class Audio
    {
        [Template("{0}")] public static extern implicit operator BaseObject(Audio value);
        public extern Audio(string @url, double @volume);
        public extern Audio(string @url);
        public extern Audio();
        [Name("all")] public static extern Audio[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("OutputFrontend")] public static extern double OutputFrontend { get; }
        [Name("OutputWorld")] public static extern double OutputWorld { get; }
        [Name("category")] public extern dynamic Category { get; [Template("{this}.category = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("currentTime")] public extern double CurrentTime { get; set; }
        [Name("duration")] public extern double Duration { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isFrontend")] public extern bool IsFrontend { get; }
        [Name("loop")] public extern bool Loop { get; set; }
        [Name("looped")] public extern bool Looped { get; set; }
        [Name("maxTime")] public extern double MaxTime { get; }
        [Name("playbackRate")] public extern double PlaybackRate { get; set; }
        [Name("playing")] public extern bool Playing { get; }
        [Name("source")] public extern string Source { get; set; }
        [Name("url")] public extern string Url { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("volume")] public extern double Volume { get; set; }
        [Name("create")] public static extern Audio Create(string @url, double @volume);
        [Name("create")] public static extern Audio Create(string @url);
        [Name("getByID")] public static extern Audio GetByID(double @id);
        [Name("playFrontend")] public static extern Audio PlayFrontend(string @url, double @volume);
        [Name("playFrontend")] public static extern Audio PlayFrontend(string @url);
        [Name("addOutput")] public extern void AddOutput(AudioOutput @output);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Template("{this}.getEventListeners(Program.RuntimeApi.csPlain({0}))")] public extern dynamic[] GetEventListeners(object @eventName);
        [Name("getEventListeners")] public extern dynamic[] GetEventListeners();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getOutputs")] public extern AudioOutput[] GetOutputs();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.off({0}, Program.RuntimeApi.csPlain({1}))")] public extern void Off(string @eventName, object @callback);
        [Template("{this}.on({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle On(string @eventName, object @callback);
        [Template("{this}.once({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle Once(string @eventName, object @callback);
        [Name("pause")] public extern void Pause();
        [Name("play")] public extern dynamic Play();
        [Name("removeOutput")] public extern void RemoveOutput(AudioOutput @output);
        [Name("reset")] public extern void Reset();
        [Name("seek")] public extern void Seek(double @seconds);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setVolume")] public extern void SetVolume(double @volume);
        [Name("stop")] public extern void Stop();
    }

    [External, Name("Program.RuntimeApi.AudioCategory")]
    public class AudioCategory
    {
        public extern AudioCategory(object @name);
        [Name("distanceReverbDamping")] public extern double DistanceReverbDamping { get; set; }
        [Name("distanceRolloffScale")] public extern double DistanceRolloffScale { get; set; }
        [Name("environmentalFilterDamping")] public extern double EnvironmentalFilterDamping { get; set; }
        [Name("environmentalLoudness")] public extern double EnvironmentalLoudness { get; set; }
        [Name("highPassFilterCutoff")] public extern double HighPassFilterCutoff { get; set; }
        [Name("interiorReverbDamping")] public extern double InteriorReverbDamping { get; set; }
        [Name("lowPassFilterCutoff")] public extern double LowPassFilterCutoff { get; set; }
        [Name("name")] public extern dynamic Name { get; [Template("{this}.name = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("occlusionDamping")] public extern double OcclusionDamping { get; set; }
        [Name("pitch")] public extern double Pitch { get; set; }
        [Name("plateauRolloffScale")] public extern double PlateauRolloffScale { get; set; }
        [Name("sourceReverbDamping")] public extern double SourceReverbDamping { get; set; }
        [Name("stonedWetLevel")] public extern double StonedWetLevel { get; set; }
        [Name("underwaterWetLevel")] public extern double UnderwaterWetLevel { get; set; }
        [Name("volume")] public extern double Volume { get; set; }
        [Template("Program.RuntimeApi.AudioCategory.get(Program.RuntimeApi.csPlain({0}))")] public static extern AudioCategory Get(object @name);
        [Template("Program.RuntimeApi.AudioCategory.getForName(Program.RuntimeApi.csPlain({0}))")] public static extern AudioCategory GetForName(object @categoryName);
    }

    [External, Name("Program.RuntimeApi.AudioFilter")]
    public class AudioFilter
    {
        public extern AudioFilter(object @hash);
        [Name("audioCategory")] public extern dynamic AudioCategory { get; [Template("{this}.audioCategory = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("hash")] public extern double Hash { get; }
        [Template("Program.RuntimeApi.AudioFilter.create(Program.RuntimeApi.csPlain({0}))")] public static extern AudioFilter Create(object @nameOrHash);
        [Name("addAutowahEffect")] public extern double AddAutowahEffect(double @fDryMix, double @fWetMix, double @fFeedback, double @fRate, double @fRange, double @fFreq, double @priority);
        [Name("addBqfEffect")] public extern double AddBqfEffect(double @lFilter, double @fCenter, double @fGain, double @fBandwidth, double @fQ, double @fS, double @priority);
        [Name("addChorusEffect")] public extern double AddChorusEffect(double @fDryMix, double @fWetMix, double @fFeedback, double @fMinSweep, double @fMaxSweep, double @fRate, double @priority);
        [Name("addCompressor2Effect")] public extern double AddCompressor2Effect(double @fGain, double @fThreshold, double @fRatio, double @fAttack, double @fRelease, double @priority);
        [Name("addDampEffect")] public extern double AddDampEffect(double @fTarget, double @fQuiet, double @fRate, double @fGain, double @fDelay, double @priority);
        [Name("addDistortionEffect")] public extern double AddDistortionEffect(double @fDrive, double @fDryMix, double @fWetMix, double @fFeedback, double @fVolume, double @priority);
        [Name("addEcho4Effect")] public extern double AddEcho4Effect(double @fDryMix, double @fWetMix, double @fFeedback, double @fDelay, double @priority);
        [Name("addFreeverbEffect")] public extern double AddFreeverbEffect(double @fDryMix, double @fWetMix, double @fRoomSize, double @fDamp, double @fWidth, double @lMode, double @priority);
        [Name("addPeakeqEffect")] public extern double AddPeakeqEffect(double @lBand, double @fBandwidth, double @fQ, double @fCenter, double @fGain, double @priority);
        [Name("addPhaserEffect")] public extern double AddPhaserEffect(double @fDryMix, double @fWetMix, double @fFeedback, double @fRate, double @fRange, double @fFreq, double @priority);
        [Name("addPitchshiftEffect")] public extern double AddPitchshiftEffect(double @fPitchShift, double @fSemitones, double @lFFTsize, double @lOsamp, double @priority);
        [Name("addRotateEffect")] public extern double AddRotateEffect(double @fRate, double @priority);
        [Name("addVolumeEffect")] public extern double AddVolumeEffect(double @fVolume, double @priority, double @channel);
        [Name("addVolumeEffect")] public extern double AddVolumeEffect(double @fVolume, double @priority);
        [Name("removeEffect")] public extern bool RemoveEffect(double @hfxHandler);
        [Name("toString")] public extern string ToString();
    }

    [External, Name("Program.RuntimeApi.AudioOutput")]
    public class AudioOutput
    {
        private extern AudioOutput();
        [Template("{0}")] public static extern implicit operator BaseObject(AudioOutput value);
        [Name("all")] public static extern AudioOutput[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("category")] public extern double Category { get; set; }
        [Name("filter")] public extern AudioFilter Filter { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("muted")] public extern bool Muted { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("volume")] public extern double Volume { get; set; }
        [Name("getByID")] public static extern AudioOutput GetByID(double @id);
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.AudioOutputAttached")]
    public class AudioOutputAttached
    {
        [Template("{0}")] public static extern implicit operator BaseObject(AudioOutputAttached value);
        [Template("{0}")] public static extern implicit operator AudioOutput(AudioOutputAttached value);
        public extern AudioOutputAttached(object @entity, double @categoryHash);
        public extern AudioOutputAttached(object @entity);
        [Name("all")] public static extern AudioOutputAttached[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("category")] public extern double Category { get; set; }
        [Name("entity")] public extern dynamic Entity { get; [Template("{this}.entity = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("filter")] public extern AudioFilter Filter { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("maxDistance")] public extern double MaxDistance { get; set; }
        [Name("muted")] public extern bool Muted { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("volume")] public extern double Volume { get; set; }
        [Name("getByID")] public static extern AudioOutputAttached GetByID(double @id);
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.AudioOutputFrontend")]
    public class AudioOutputFrontend
    {
        [Template("{0}")] public static extern implicit operator BaseObject(AudioOutputFrontend value);
        [Template("{0}")] public static extern implicit operator AudioOutput(AudioOutputFrontend value);
        public extern AudioOutputFrontend(double @categoryHash);
        public extern AudioOutputFrontend();
        [Name("all")] public static extern AudioOutputFrontend[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("category")] public extern double Category { get; set; }
        [Name("filter")] public extern AudioFilter Filter { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("muted")] public extern bool Muted { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("volume")] public extern double Volume { get; set; }
        [Name("getByID")] public static extern AudioOutputFrontend GetByID(double @id);
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.AudioOutputWorld")]
    public class AudioOutputWorld
    {
        [Template("{0}")] public static extern implicit operator BaseObject(AudioOutputWorld value);
        [Template("{0}")] public static extern implicit operator AudioOutput(AudioOutputWorld value);
        public extern AudioOutputWorld(object @pos, double @categoryHash);
        public extern AudioOutputWorld(object @pos);
        [Name("all")] public static extern AudioOutputWorld[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("category")] public extern double Category { get; set; }
        [Name("filter")] public extern AudioFilter Filter { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("maxDistance")] public extern double MaxDistance { get; set; }
        [Name("muted")] public extern bool Muted { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("volume")] public extern double Volume { get; set; }
        [Name("getByID")] public static extern AudioOutputWorld GetByID(double @id);
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.BaseObject")]
    public class BaseObject
    {
        private extern BaseObject();
        [Name("id")] public extern double Id { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern dynamic GetByID(double @type, double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @type, double @remoteId);
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Blip")]
    public class Blip
    {
        private extern Blip();
        [Template("{0}")] public static extern implicit operator BaseObject(Blip value);
        [Template("{0}")] public static extern implicit operator WorldObject(Blip value);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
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
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; }
        [Name("isHiddenOnLegend")] public extern bool IsHiddenOnLegend { get; set; }
        [Name("isMinimalOnEdge")] public extern bool IsMinimalOnEdge { get; set; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isShortHeightThreshold")] public extern bool IsShortHeightThreshold { get; set; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("name")] public extern string Name { get; set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("refCount")] public extern double RefCount { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern double RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("secondaryColor")] public extern dynamic SecondaryColor { get; [Template("{this}.secondaryColor = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("useHeightIndicatorOnEdge")] public extern bool UseHeightIndicatorOnEdge { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.Checkpoint")]
    public class Checkpoint
    {
        [Template("{0}")] public static extern implicit operator BaseObject(Checkpoint value);
        public extern Checkpoint(double @type, object @pos, object @nextPos, double @radius, double @height, object @color, object @iconColor, double @streamingDistance);
        public extern Checkpoint(double @type, object @pos, object @nextPos, double @radius, double @height, object @color, object @iconColor);
        public extern Checkpoint(double @type, object @pos, object @nextPos, double @radius, double @height, object @color);
        public extern Checkpoint(double @type, object @pos, object @nextPos, double @radius, double @height);
        public extern Checkpoint(double @type, object @pos, object @nextPos, double @radius);
        public extern Checkpoint(double @type, object @pos, object @nextPos);
        public extern Checkpoint(double @type, object @pos);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("checkpointType")] public extern double CheckpointType { get; set; }
        [Name("color")] public extern dynamic Color { get; [Template("{this}.color = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("height")] public extern double Height { get; set; }
        [Name("iconColor")] public extern dynamic IconColor { get; [Template("{this}.iconColor = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("nextPos")] public extern dynamic NextPos { get; [Template("{this}.nextPos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("pos")] public extern dynamic Pos { get; [Template("{this}.pos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("radius")] public extern double Radius { get; set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.ColShape")]
    public class ColShape
    {
        private extern ColShape();
        [Template("{0}")] public static extern implicit operator BaseObject(ColShape value);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern dynamic Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern dynamic Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern dynamic[] Points { get; }
        [Name("pos")] public extern dynamic Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Colshape")]
    public class Colshape
    {
        private extern Colshape();
        [Template("{0}")] public static extern implicit operator BaseObject(Colshape value);
        [Template("{0}")] public static extern implicit operator WorldObject(Colshape value);
        [Template("{0}")] public static extern implicit operator ColShape(Colshape value);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeCircle")]
    public class ColshapeCircle
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeCircle value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeCircle value);
        [Template("{0}")] public static extern implicit operator ColShape(ColshapeCircle value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeCircle value);
        public extern ColshapeCircle(double @x, double @y, double @radius);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeCuboid")]
    public class ColshapeCuboid
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeCuboid value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeCuboid value);
        [Template("{0}")] public static extern implicit operator ColShape(ColshapeCuboid value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeCuboid value);
        public extern ColshapeCuboid(double @x1, double @y1, double @z1, double @x2, double @y2, double @z2);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeCylinder")]
    public class ColshapeCylinder
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeCylinder value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeCylinder value);
        [Template("{0}")] public static extern implicit operator ColShape(ColshapeCylinder value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeCylinder value);
        public extern ColshapeCylinder(double @x, double @y, double @z, double @radius, double @height);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapePolygon")]
    public class ColshapePolygon
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapePolygon value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapePolygon value);
        [Template("{0}")] public static extern implicit operator ColShape(ColshapePolygon value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapePolygon value);
        public extern ColshapePolygon(double @minZ, double @maxZ, object[] @points);
        public extern ColshapePolygon(double @minZ, double @maxZ, double[] @points);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeRectangle")]
    public class ColshapeRectangle
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeRectangle value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeRectangle value);
        public extern ColshapeRectangle(double @x1, double @y1, double @x2, double @y2);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector2 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern Vector2 Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.ColshapeSphere")]
    public class ColshapeSphere
    {
        [Template("{0}")] public static extern implicit operator BaseObject(ColshapeSphere value);
        [Template("{0}")] public static extern implicit operator WorldObject(ColshapeSphere value);
        [Template("{0}")] public static extern implicit operator ColShape(ColshapeSphere value);
        [Template("{0}")] public static extern implicit operator Colshape(ColshapeSphere value);
        public extern ColshapeSphere(double @x, double @y, double @z, double @radius);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("colshapeType")] public extern double ColshapeType { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("halfExtents")] public extern dynamic HalfExtents { get; }
        [Name("height")] public extern double Height { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("kind")] public extern string Kind { get; }
        [Name("max")] public extern Vector3 Max { get; }
        [Name("maxZ")] public extern double MaxZ { get; }
        [Name("min")] public extern Vector3 Min { get; }
        [Name("minZ")] public extern double MinZ { get; }
        [Name("playersOnly")] public extern bool PlayersOnly { get; set; }
        [Name("points")] public extern Vector2[] Points { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("radius")] public extern double Radius { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Template("{this}.isEntityIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsEntityIn(object @entity);
        [Template("{this}.isPointIn(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointIn(object @point);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.Entity")]
    public class Entity
    {
        private extern Entity();
        [Template("{0}")] public static extern implicit operator BaseObject(Entity value);
        [Template("{0}")] public static extern implicit operator WorldObject(Entity value);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("collision")] public extern bool Collision { get; }
        [Name("dimension")] public extern double Dimension { get; }
        [Name("frozen")] public extern bool Frozen { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; }
        [Name("getByID")] public static extern dynamic GetByID(double @type, double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @type, double @remoteId);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
    }

    [External, Name("Program.RuntimeApi.Font")]
    public class Font
    {
        public extern Font(double @fontId, string @name);
        [Name("fontId")] public extern double FontId { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("name")] public extern string Name { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern dynamic GetByID(double @type, double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @type, double @remoteId);
        [Name("register")] public static extern Font Register(string @path);
        [Name("toString")] public extern string ToString();
    }

    [External, Name("Program.RuntimeApi.Gamepad")]
    public class Gamepad
    {
        private extern Gamepad();
        [Name("count")] public static extern double Count { get; }
        [Name("axisLeftX")] public extern double AxisLeftX { get; }
        [Name("axisLeftY")] public extern double AxisLeftY { get; }
        [Name("axisRightX")] public extern double AxisRightX { get; }
        [Name("axisRightY")] public extern double AxisRightY { get; }
        [Name("connected")] public extern bool Connected { get; }
        [Name("id")] public extern string Id { get; }
        [Name("index")] public extern double Index { get; }
        [Name("leftTrigger")] public extern double LeftTrigger { get; }
        [Name("rightTrigger")] public extern double RightTrigger { get; }
        [Name("get")] public static extern Gamepad Get(double @index);
        [Name("isButtonDown")] public extern bool IsButtonDown(double @button);
        [Name("isButtonPressed")] public extern bool IsButtonPressed(double @button);
    }

    [External, Name("Program.RuntimeApi.HandlingData")]
    public class HandlingData
    {
        public extern HandlingData(double @hash);
        public extern HandlingData();
        [Name("acceleration")] public extern double Acceleration { get; set; }
        [Name("antiRollBarBiasFront")] public extern dynamic AntiRollBarBiasFront { get; [Template("{this}.antiRollBarBiasFront = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("antiRollBarBiasRear")] public extern dynamic AntiRollBarBiasRear { get; [Template("{this}.antiRollBarBiasRear = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("antiRollBarForce")] public extern dynamic AntiRollBarForce { get; [Template("{this}.antiRollBarForce = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("brakeBiasFront")] public extern dynamic BrakeBiasFront { get; [Template("{this}.brakeBiasFront = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("brakeBiasRear")] public extern dynamic BrakeBiasRear { get; [Template("{this}.brakeBiasRear = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("brakeForce")] public extern double BrakeForce { get; set; }
        [Name("camberStiffnesss")] public extern dynamic CamberStiffnesss { get; [Template("{this}.camberStiffnesss = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("centreOfMassOffset")] public extern Vector3 CentreOfMassOffset { get; set; }
        [Name("clutchChangeRateScaleDownShift")] public extern dynamic ClutchChangeRateScaleDownShift { get; [Template("{this}.clutchChangeRateScaleDownShift = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("clutchChangeRateScaleUpShift")] public extern dynamic ClutchChangeRateScaleUpShift { get; [Template("{this}.clutchChangeRateScaleUpShift = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("collisionDamageMult")] public extern dynamic CollisionDamageMult { get; [Template("{this}.collisionDamageMult = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("damageFlags")] public extern dynamic DamageFlags { get; [Template("{this}.damageFlags = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("deformationDamageMult")] public extern dynamic DeformationDamageMult { get; [Template("{this}.deformationDamageMult = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("downforceModifier")] public extern dynamic DownforceModifier { get; [Template("{this}.downforceModifier = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("driveBiasFront")] public extern dynamic DriveBiasFront { get; [Template("{this}.driveBiasFront = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("driveBiasRear")] public extern dynamic DriveBiasRear { get; [Template("{this}.driveBiasRear = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("driveInertia")] public extern dynamic DriveInertia { get; [Template("{this}.driveInertia = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("driveMaxFlatVel")] public extern dynamic DriveMaxFlatVel { get; [Template("{this}.driveMaxFlatVel = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("engineDamageMult")] public extern dynamic EngineDamageMult { get; [Template("{this}.engineDamageMult = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("handBrakeForce")] public extern dynamic HandBrakeForce { get; [Template("{this}.handBrakeForce = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("handlingFlags")] public extern dynamic HandlingFlags { get; [Template("{this}.handlingFlags = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("handlingNameHash")] public extern double HandlingNameHash { get; set; }
        [Name("inertiaMultiplier")] public extern Vector3 InertiaMultiplier { get; set; }
        [Name("initialDragCoeff")] public extern dynamic InitialDragCoeff { get; [Template("{this}.initialDragCoeff = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("initialDriveForce")] public extern dynamic InitialDriveForce { get; [Template("{this}.initialDriveForce = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("initialDriveGears")] public extern dynamic InitialDriveGears { get; [Template("{this}.initialDriveGears = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("initialDriveMaxFlatVel")] public extern double InitialDriveMaxFlatVel { get; set; }
        [Name("lowSpeedTractionLossMult")] public extern dynamic LowSpeedTractionLossMult { get; [Template("{this}.lowSpeedTractionLossMult = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("mass")] public extern dynamic Mass { get; [Template("{this}.mass = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("maxBraking")] public extern double MaxBraking { get; set; }
        [Name("maxPassengers")] public extern double MaxPassengers { get; set; }
        [Name("maxTraction")] public extern double MaxTraction { get; set; }
        [Name("measured")] public extern bool Measured { get; set; }
        [Name("modelFlags")] public extern dynamic ModelFlags { get; [Template("{this}.modelFlags = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("monetaryValue")] public extern dynamic MonetaryValue { get; [Template("{this}.monetaryValue = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("oilVolume")] public extern dynamic OilVolume { get; [Template("{this}.oilVolume = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("percentSubmerged")] public extern dynamic PercentSubmerged { get; [Template("{this}.percentSubmerged = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("percentSubmergedRatio")] public extern dynamic PercentSubmergedRatio { get; [Template("{this}.percentSubmergedRatio = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("petrolTankVolume")] public extern dynamic PetrolTankVolume { get; [Template("{this}.petrolTankVolume = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("rollCentreHeightFront")] public extern dynamic RollCentreHeightFront { get; [Template("{this}.rollCentreHeightFront = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("rollCentreHeightRear")] public extern dynamic RollCentreHeightRear { get; [Template("{this}.rollCentreHeightRear = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("seatOffsetDistX")] public extern dynamic SeatOffsetDistX { get; [Template("{this}.seatOffsetDistX = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("seatOffsetDistY")] public extern dynamic SeatOffsetDistY { get; [Template("{this}.seatOffsetDistY = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("seatOffsetDistZ")] public extern dynamic SeatOffsetDistZ { get; [Template("{this}.seatOffsetDistZ = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("steeringLock")] public extern double SteeringLock { get; set; }
        [Name("steeringLockRatio")] public extern dynamic SteeringLockRatio { get; [Template("{this}.steeringLockRatio = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionBiasFront")] public extern dynamic SuspensionBiasFront { get; [Template("{this}.suspensionBiasFront = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionBiasRear")] public extern dynamic SuspensionBiasRear { get; [Template("{this}.suspensionBiasRear = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionCompDamp")] public extern dynamic SuspensionCompDamp { get; [Template("{this}.suspensionCompDamp = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionForce")] public extern dynamic SuspensionForce { get; [Template("{this}.suspensionForce = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionLowerLimit")] public extern dynamic SuspensionLowerLimit { get; [Template("{this}.suspensionLowerLimit = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionRaise")] public extern dynamic SuspensionRaise { get; [Template("{this}.suspensionRaise = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionReboundDamp")] public extern dynamic SuspensionReboundDamp { get; [Template("{this}.suspensionReboundDamp = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("suspensionUpperLimit")] public extern dynamic SuspensionUpperLimit { get; [Template("{this}.suspensionUpperLimit = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionBiasFront")] public extern dynamic TractionBiasFront { get; [Template("{this}.tractionBiasFront = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionBiasRear")] public extern dynamic TractionBiasRear { get; [Template("{this}.tractionBiasRear = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionCurveLateral")] public extern dynamic TractionCurveLateral { get; [Template("{this}.tractionCurveLateral = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionCurveLateralRatio")] public extern dynamic TractionCurveLateralRatio { get; [Template("{this}.tractionCurveLateralRatio = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionCurveMax")] public extern double TractionCurveMax { get; set; }
        [Name("tractionCurveMaxRatio")] public extern dynamic TractionCurveMaxRatio { get; [Template("{this}.tractionCurveMaxRatio = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionCurveMin")] public extern dynamic TractionCurveMin { get; [Template("{this}.tractionCurveMin = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionCurveMinRatio")] public extern dynamic TractionCurveMinRatio { get; [Template("{this}.tractionCurveMinRatio = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionLossMult")] public extern dynamic TractionLossMult { get; [Template("{this}.tractionLossMult = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionSpringDeltaMax")] public extern dynamic TractionSpringDeltaMax { get; [Template("{this}.tractionSpringDeltaMax = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tractionSpringDeltaMaxRatio")] public extern dynamic TractionSpringDeltaMaxRatio { get; [Template("{this}.tractionSpringDeltaMaxRatio = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("unkFloat1")] public extern dynamic UnkFloat1 { get; [Template("{this}.unkFloat1 = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("unkFloat2")] public extern dynamic UnkFloat2 { get; [Template("{this}.unkFloat2 = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("unkFloat4")] public extern dynamic UnkFloat4 { get; [Template("{this}.unkFloat4 = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("unkFloat5")] public extern dynamic UnkFloat5 { get; [Template("{this}.unkFloat5 = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("weaponDamageMult")] public extern dynamic WeaponDamageMult { get; [Template("{this}.weaponDamageMult = Program.RuntimeApi.csPlain({0})")] set; }
        [Template("Program.RuntimeApi.HandlingData.getForHandlingName(Program.RuntimeApi.csPlain({0}))")] public static extern HandlingData GetForHandlingName(object @handlingNameHash);
        [Name("getForHash")] public static extern HandlingData GetForHash(double @modelHash);
        [Name("getForName")] public static extern HandlingData GetForName(string @modelName);
        [Name("reloadVehiclePhysics")] public static extern bool ReloadVehiclePhysics(double @modelHash);
        [Template("{this}.applyTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic ApplyTo(object @vehicle);
        [Name("setField")] public extern HandlingData SetField(string @field, double @value);
    }

    [External, Name("Program.RuntimeApi.HttpClient")]
    public class HttpClient
    {
        [Template("{0}")] public static extern implicit operator BaseObject(HttpClient value);
        public extern HttpClient();
        [Name("connectTimeout")] public extern double ConnectTimeout { get; set; }
        [Name("id")] public extern double Id { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("create")] public static extern HttpClient Create();
        [Name("getByID")] public static extern HttpClient GetByID(double @id);
        [Name("connect")] public extern dynamic Connect(string @url, string @body);
        [Name("connect")] public extern dynamic Connect(string @url);
        [Name("delete")] public extern dynamic Delete(string @url, string @body);
        [Name("delete")] public extern dynamic Delete(string @url);
        [Name("destroy")] public extern void Destroy();
        [Name("get")] public extern dynamic Get(string @url);
        [Name("getExtraHeaders")] public extern dynamic GetExtraHeaders();
        [Name("head")] public extern dynamic Head(string @url);
        [Name("options")] public extern dynamic Options(string @url, string @body);
        [Name("options")] public extern dynamic Options(string @url);
        [Name("patch")] public extern dynamic Patch(string @url, string @body);
        [Name("patch")] public extern dynamic Patch(string @url);
        [Name("post")] public extern dynamic Post(string @url, string @body);
        [Name("post")] public extern dynamic Post(string @url);
        [Name("put")] public extern dynamic Put(string @url, string @body);
        [Name("put")] public extern dynamic Put(string @url);
        [Name("setExtraHeader")] public extern void SetExtraHeader(string @header, string @value);
        [Name("trace")] public extern dynamic Trace(string @url, string @body);
        [Name("trace")] public extern dynamic Trace(string @url);
    }

    [External, Name("Program.RuntimeApi.Interior")]
    public class Interior
    {
        private extern Interior();
        [Name("entitiesExtents")] public extern dynamic EntitiesExtents { get; }
        [Name("id")] public extern double Id { get; }
        [Name("portalCount")] public extern double PortalCount { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("roomCount")] public extern double RoomCount { get; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("getForInteriorID")] public static extern Interior GetForInteriorID(double @id);
        [Name("getPortalByIndex")] public extern InteriorPortal GetPortalByIndex(double @index);
        [Template("{this}.getRoomByHash(Program.RuntimeApi.csPlain({0}))")] public extern InteriorRoom GetRoomByHash(object @hash);
        [Name("getRoomByIndex")] public extern InteriorRoom GetRoomByIndex(double @index);
    }

    [External, Name("Program.RuntimeApi.InteriorPortal")]
    public class InteriorPortal
    {
        private extern InteriorPortal();
        [Name("cornerCount")] public extern double CornerCount { get; }
        [Name("entityCount")] public extern double EntityCount { get; }
        [Name("flag")] public extern double Flag { get; set; }
        [Name("index")] public extern double Index { get; }
        [Name("roomFrom")] public extern double RoomFrom { get; set; }
        [Name("roomTo")] public extern double RoomTo { get; set; }
        [Name("getCornerPos")] public extern Vector3 GetCornerPos(double @cornerIndex);
        [Name("getEntityArchetype")] public extern double GetEntityArchetype(double @entityIndex);
        [Name("getEntityFlag")] public extern double GetEntityFlag(double @entityIndex);
        [Name("getEntityPos")] public extern Vector3 GetEntityPos(double @entityIndex);
        [Name("getEntityRot")] public extern Vector3 GetEntityRot(double @entityIndex);
        [Template("{this}.setCornerPos({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetCornerPos(double @cornerIndex, object @value);
        [Name("setEntityFlag")] public extern void SetEntityFlag(double @entityIndex, double @flag);
    }

    [External, Name("Program.RuntimeApi.InteriorRoom")]
    public class InteriorRoom
    {
        private extern InteriorRoom();
        [Name("extents")] public extern dynamic Extents { get; [Template("{this}.extents = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("flag")] public extern double Flag { get; set; }
        [Name("index")] public extern double Index { get; }
        [Name("name")] public extern string Name { get; }
        [Name("nameHash")] public extern double NameHash { get; }
        [Name("timecycle")] public extern double Timecycle { get; set; }
    }

    [External, Name("Program.RuntimeApi.Keybind")]
    public class Keybind
    {
        public extern Keybind(object @key, bool @hold);
        public extern Keybind(object @key);
        [Name("disabled")] public extern bool Disabled { get; set; }
        [Name("enableInUi")] public extern bool EnableInUi { get; set; }
        [Name("gameControlsOnly")] public extern bool GameControlsOnly { get; set; }
        [Name("hold")] public extern bool Hold { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isPressed")] public extern bool IsPressed { get; }
        [Name("key")] public extern double Key { get; set; }
        [Name("repeatIntervalMs")] public extern double RepeatIntervalMs { get; set; }
        [Name("destroy")] public extern void Destroy();
        [Name("off")] public extern void Off(string @event, Action @handler);
        [Name("on")] public extern void On(string @event, Action @handler);
    }

    [External, Name("Program.RuntimeApi.LocalObject")]
    public class LocalObject
    {
        [Template("{0}")] public static extern implicit operator BaseObject(LocalObject value);
        public extern LocalObject(object @model, object @pos, object @rot, bool @noOffset, bool @dynamic, bool @useStreaming, double @streamingDistance);
        public extern LocalObject(object @model, object @pos, object @rot, bool @noOffset, bool @dynamic, bool @useStreaming);
        public extern LocalObject(object @model, object @pos, object @rot, bool @noOffset, bool @dynamic);
        public extern LocalObject(object @model, object @pos, object @rot, bool @noOffset);
        public extern LocalObject(object @model, object @pos, object @rot);
        public extern LocalObject(object @model, object @pos);
        [Name("all")] public static extern LocalObject[] All { get; }
        [Name("allWorld")] public static extern LocalObject[] AllWorld { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("dynamic")] public extern bool Dynamic { get; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("hasGravity")] public extern bool HasGravity { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isCollisionEnabled")] public extern bool IsCollisionEnabled { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("isWeaponObject")] public extern bool IsWeaponObject { get; }
        [Name("isWorldObject")] public extern bool IsWorldObject { get; }
        [Name("lodDistance")] public extern double LodDistance { get; set; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwner")] public extern dynamic NetOwner { get; }
        [Name("noOffset")] public extern bool NoOffset { get; set; }
        [Name("pos")] public extern dynamic Pos { get; [Template("{this}.pos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("positionFrozen")] public extern bool PositionFrozen { get; set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern dynamic Rot { get; [Template("{this}.rot = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("textureVariation")] public extern double TextureVariation { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("useStreaming")] public extern bool UseStreaming { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern LocalObject GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @remoteId);
        [Name("getByScriptID")] public static extern LocalObject GetByScriptID(double @scriptID);
        [Name("activatePhysics")] public extern void ActivatePhysics();
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachToEntity(object @entity, double @bone);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachToEntity(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("placeOnGroundProperly")] public extern void PlaceOnGroundProperly();
        [Name("resetAlpha")] public extern void ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
        [Name("toggleCollision")] public extern void ToggleCollision(bool @toggle, bool @keepPhysics);
        [Name("toggleCollision")] public extern void ToggleCollision(bool @toggle);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn(double @timeout);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.LocalPed")]
    public class LocalPed
    {
        [Template("{0}")] public static extern implicit operator BaseObject(LocalPed value);
        public extern LocalPed(object @model, double @dimension, object @pos, object @rot, bool @useStreaming, double @streamingDistance);
        public extern LocalPed(object @model, double @dimension, object @pos, object @rot, bool @useStreaming);
        public extern LocalPed(object @model, double @dimension, object @pos, object @rot);
        public extern LocalPed(object @model, double @dimension, object @pos);
        public extern LocalPed(object @model, object @pos, object @rot, bool @useStreaming, double @streamingDistance);
        public extern LocalPed(object @model, object @pos, object @rot, bool @useStreaming);
        public extern LocalPed(object @model, object @pos, object @rot);
        public extern LocalPed(object @model, object @pos);
        [Name("all")] public static extern LocalPed[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("armour")] public extern double Armour { get; }
        [Name("bodyDepth")] public extern double BodyDepth { get; set; }
        [Name("bodyShape")] public extern double BodyShape { get; set; }
        [Name("bodyWidth")] public extern double BodyWidth { get; set; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("currentWeapon")] public extern double CurrentWeapon { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("health")] public extern double Health { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("maxHealth")] public extern double MaxHealth { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwner")] public extern dynamic NetOwner { get; }
        [Name("noOffset")] public extern bool NoOffset { get; set; }
        [Name("pos")] public extern dynamic Pos { get; [Template("{this}.pos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern dynamic Rot { get; [Template("{this}.rot = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("type")] public extern double Type { get; }
        [Name("useStreaming")] public extern bool UseStreaming { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern LocalPed GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @remoteId);
        [Name("getByScriptID")] public static extern LocalPed GetByScriptID(double @scriptID);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Template("{this}.setBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void SetBodyScale(object @size);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn(double @timeout);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.LocalVehicle")]
    public class LocalVehicle
    {
        [Template("{0}")] public static extern implicit operator BaseObject(LocalVehicle value);
        public extern LocalVehicle(object @model, double @dimension, object @pos, object @rot, bool @useStreaming, double @streamingDistance);
        public extern LocalVehicle(object @model, double @dimension, object @pos, object @rot, bool @useStreaming);
        public extern LocalVehicle(object @model, double @dimension, object @pos, object @rot);
        public extern LocalVehicle(object @model, double @dimension, object @pos);
        public extern LocalVehicle(object @model, object @pos, object @rot, bool @useStreaming, double @streamingDistance);
        public extern LocalVehicle(object @model, object @pos, object @rot, bool @useStreaming);
        public extern LocalVehicle(object @model, object @pos, object @rot);
        public extern LocalVehicle(object @model, object @pos);
        [Name("all")] public static extern LocalVehicle[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("absLight")] public extern bool AbsLight { get; set; }
        [Name("batteryLight")] public extern bool BatteryLight { get; set; }
        [Name("bodyHealth")] public extern double BodyHealth { get; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("engineHealth")] public extern double EngineHealth { get; }
        [Name("engineLight")] public extern bool EngineLight { get; set; }
        [Name("engineOn")] public extern bool EngineOn { get; }
        [Name("engineTemperature")] public extern double EngineTemperature { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("fuelLevel")] public extern double FuelLevel { get; set; }
        [Name("gear")] public extern double Gear { get; set; }
        [Name("handling")] public extern HandlingData Handling { get; }
        [Name("id")] public extern double Id { get; }
        [Name("indicatorLights")] public extern double IndicatorLights { get; set; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("lockState")] public extern double LockState { get; }
        [Name("maxGear")] public extern double MaxGear { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwner")] public extern dynamic NetOwner { get; }
        [Name("noOffset")] public extern bool NoOffset { get; set; }
        [Name("oilLevel")] public extern double OilLevel { get; set; }
        [Name("oilLight")] public extern bool OilLight { get; set; }
        [Name("petrolLight")] public extern bool PetrolLight { get; set; }
        [Name("petrolTankHealth")] public extern double PetrolTankHealth { get; }
        [Name("pos")] public extern dynamic Pos { get; [Template("{this}.pos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern dynamic Rot { get; [Template("{this}.rot = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("rpm")] public extern double Rpm { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("seatCount")] public extern double SeatCount { get; }
        [Name("speed")] public extern double Speed { get; }
        [Name("speedVector")] public extern dynamic SpeedVector { get; }
        [Name("steeringAngle")] public extern double SteeringAngle { get; set; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("suspensionHeight")] public extern double SuspensionHeight { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("useStreaming")] public extern bool UseStreaming { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("wheelsCount")] public extern double WheelsCount { get; }
        [Name("getByID")] public static extern LocalVehicle GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @remoteId);
        [Name("getByScriptID")] public static extern LocalVehicle GetByScriptID(double @scriptID);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("getWheelCamber")] public extern double GetWheelCamber(double @wheel);
        [Name("getWheelConfigFlag")] public extern bool GetWheelConfigFlag(double @wheel, double @flag);
        [Name("getWheelDynamicFlag")] public extern bool GetWheelDynamicFlag(double @wheel, double @flag);
        [Name("getWheelHeight")] public extern double GetWheelHeight(double @wheel);
        [Name("getWheelRimRadius")] public extern double GetWheelRimRadius(double @wheel);
        [Name("getWheelSurfaceMaterial")] public extern double GetWheelSurfaceMaterial(double @wheel);
        [Name("getWheelTrackWidth")] public extern double GetWheelTrackWidth(double @wheel);
        [Name("getWheelTyreRadius")] public extern double GetWheelTyreRadius(double @wheel);
        [Name("getWheelTyreWidth")] public extern double GetWheelTyreWidth(double @wheel);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("resetDashboardLights")] public extern void ResetDashboardLights();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Name("setBurnout")] public extern void SetBurnout(bool @toggle);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Name("setupTransmission")] public extern void SetupTransmission();
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
        [Name("setWheelCamber")] public extern void SetWheelCamber(double @wheel, double @value);
        [Name("setWheelConfigFlag")] public extern void SetWheelConfigFlag(double @wheel, double @flag, bool @value);
        [Name("setWheelDynamicFlag")] public extern void SetWheelDynamicFlag(double @wheel, double @flag, bool @value);
        [Name("setWheelHeight")] public extern void SetWheelHeight(double @wheel, double @value);
        [Name("setWheelRimRadius")] public extern void SetWheelRimRadius(double @wheel, double @value);
        [Name("setWheelTrackWidth")] public extern void SetWheelTrackWidth(double @wheel, double @value);
        [Name("setWheelTyreRadius")] public extern void SetWheelTyreRadius(double @wheel, double @value);
        [Name("setWheelTyreWidth")] public extern void SetWheelTyreWidth(double @wheel, double @value);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn(double @timeout);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.MapZoomData")]
    public class MapZoomData
    {
        private extern MapZoomData();
        [Name("fScrollSpeed")] public extern double FScrollSpeed { get; set; }
        [Name("fZoomScale")] public extern double FZoomScale { get; set; }
        [Name("fZoomSpeed")] public extern double FZoomSpeed { get; set; }
        [Name("vTilesX")] public extern double VTilesX { get; set; }
        [Name("vTilesY")] public extern double VTilesY { get; set; }
        [Template("Program.RuntimeApi.MapZoomData.get(Program.RuntimeApi.csPlain({0}))")] public static extern MapZoomData Get(object @zoomData);
        [Name("resetAll")] public static extern void ResetAll();
        [Name("reset")] public extern void Reset();
    }

    [External, Name("Program.RuntimeApi.Marker")]
    public class Marker
    {
        [Template("{0}")] public static extern implicit operator BaseObject(Marker value);
        public extern Marker(double @type, object @position, object @color, bool @useStreaming, double @streamingDistance);
        public extern Marker(double @type, object @position, object @color, bool @useStreaming);
        public extern Marker(double @type, object @position, object @color);
        public extern Marker(double @type, object @position);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("bobUpAndDown")] public extern bool BobUpAndDown { get; set; }
        [Name("color")] public extern dynamic Color { get; [Template("{this}.color = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("dir")] public extern dynamic Dir { get; [Template("{this}.dir = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("drawOnEnts")] public extern bool DrawOnEnts { get; set; }
        [Name("faceCamera")] public extern bool FaceCamera { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isGlobal")] public extern bool IsGlobal { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("markerType")] public extern double MarkerType { get; set; }
        [Name("p19")] public extern double P19 { get; set; }
        [Name("pos")] public extern dynamic Pos { get; [Template("{this}.pos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern dynamic Rot { get; [Template("{this}.rot = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("rotate")] public extern bool Rotate { get; set; }
        [Name("scale")] public extern dynamic Scale { get; [Template("{this}.scale = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("target")] public extern dynamic Target { get; }
        [Name("textureDict")] public extern string TextureDict { get; set; }
        [Name("textureName")] public extern string TextureName { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.MemoryBuffer")]
    public class MemoryBuffer
    {
        public extern MemoryBuffer(double @size);
        [Name("data")] public extern dynamic Data { get; }
        [Name("size")] public extern double Size { get; }
        [Name("byte")] public extern dynamic Byte(double @offset);
        [Name("double")] public extern dynamic Double(double @offset);
        [Name("float")] public extern dynamic Float(double @offset);
        [Name("free")] public extern bool Free();
        [Name("int")] public extern dynamic Int(double @offset);
        [Name("long")] public extern dynamic Long(double @offset);
        [Name("short")] public extern dynamic Short(double @offset);
        [Name("string")] public extern string String(double @offset, double @length);
        [Name("ubyte")] public extern dynamic Ubyte(double @offset);
        [Name("uint")] public extern dynamic Uint(double @offset);
        [Name("ulong")] public extern dynamic Ulong(double @offset);
        [Name("ushort")] public extern dynamic Ushort(double @offset);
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
        [Name("streamedIn")] public static extern GameObject[] StreamedIn { get; }
        [Name("alpha")] public extern double Alpha { get; }
        [Name("collision")] public extern bool Collision { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("heading")] public extern double Heading { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isDead")] public extern bool IsDead { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("lodDistance")] public extern double LodDistance { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("model")] public extern double Model { get; }
        [Name("nativeModel")] public extern double NativeModel { get; }
        [Name("netOwner")] public extern dynamic NetOwner { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("speed")] public extern double Speed { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("textureVariation")] public extern double TextureVariation { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; }
        [Name("get")] public static extern GameObject Get(double @id);
        [Name("getByID")] public static extern GameObject GetByID(double @id);
        [Name("getByRemoteID")] public static extern GameObject GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern void DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMetaData")] public extern void DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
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
        [Name("streamedIn")] public static extern dynamic[] StreamedIn { get; }
        [Name("alpha")] public extern double Alpha { get; }
        [Name("armour")] public extern double Armour { get; }
        [Name("bodyDepth")] public extern double BodyDepth { get; set; }
        [Name("bodyShape")] public extern double BodyShape { get; set; }
        [Name("bodyWidth")] public extern double BodyWidth { get; set; }
        [Name("collision")] public extern bool Collision { get; }
        [Name("currentWeapon")] public extern double CurrentWeapon { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("heading")] public extern double Heading { get; }
        [Name("health")] public extern double Health { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isDead")] public extern bool IsDead { get; }
        [Name("isNative")] public extern bool IsNative { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("maxHealth")] public extern double MaxHealth { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("model")] public extern double Model { get; }
        [Name("nativeModel")] public extern double NativeModel { get; }
        [Name("netOwner")] public extern dynamic NetOwner { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("speed")] public extern double Speed { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern void DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMetaData")] public extern void DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Template("{this}.setBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void SetBodyScale(object @size);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
    }

    [External, Name("Program.RuntimeApi.Player")]
    public class Player
    {
        private extern Player();
        [Template("{0}")] public static extern implicit operator BaseObject(Player value);
        [Template("{0}")] public static extern implicit operator WorldObject(Player value);
        [Template("{0}")] public static extern implicit operator Entity(Player value);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("local")] public static extern PlayerLocal Local { get; }
        [Name("streamedIn")] public static extern Player[] StreamedIn { get; }
        [Name("aimPos")] public extern dynamic AimPos { get; }
        [Name("alpha")] public extern double Alpha { get; }
        [Name("armour")] public extern double Armour { get; }
        [Name("bodyDepth")] public extern double BodyDepth { get; set; }
        [Name("bodyShape")] public extern double BodyShape { get; set; }
        [Name("bodyWidth")] public extern double BodyWidth { get; set; }
        [Name("collision")] public extern bool Collision { get; }
        [Name("currentAmmo")] public extern double CurrentAmmo { get; }
        [Name("currentWeapon")] public extern double CurrentWeapon { get; }
        [Name("currentWeaponComponents")] public extern double[] CurrentWeaponComponents { get; }
        [Name("currentWeaponTintIndex")] public extern double CurrentWeaponTintIndex { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("entityAimingAt")] public extern dynamic EntityAimingAt { get; }
        [Name("entityAimOffset")] public extern dynamic EntityAimOffset { get; }
        [Name("filter")] public extern AudioFilter Filter { get; set; }
        [Name("flashlightActive")] public extern bool FlashlightActive { get; }
        [Name("forwardSpeed")] public extern double ForwardSpeed { get; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("heading")] public extern double Heading { get; }
        [Name("headRot")] public extern dynamic HeadRot { get; }
        [Name("health")] public extern double Health { get; }
        [Name("id")] public extern double Id { get; }
        [Name("invincible")] public extern bool Invincible { get; }
        [Name("isAiming")] public extern bool IsAiming { get; }
        [Name("isCrouching")] public extern bool IsCrouching { get; }
        [Name("isDead")] public extern bool IsDead { get; }
        [Name("isEnteringVehicle")] public extern bool IsEnteringVehicle { get; }
        [Name("isInCover")] public extern bool IsInCover { get; }
        [Name("isInMelee")] public extern bool IsInMelee { get; }
        [Name("isInRagdoll")] public extern bool IsInRagdoll { get; }
        [Name("isJumping")] public extern bool IsJumping { get; }
        [Name("isLeavingVehicle")] public extern bool IsLeavingVehicle { get; }
        [Name("isOnLadder")] public extern bool IsOnLadder { get; }
        [Name("isParachuting")] public extern bool IsParachuting { get; }
        [Name("isReloading")] public extern bool IsReloading { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isShooting")] public extern bool IsShooting { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStealthy")] public extern bool IsStealthy { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("isTalking")] public extern bool IsTalking { get; }
        [Name("maxArmour")] public extern double MaxArmour { get; }
        [Name("maxHealth")] public extern double MaxHealth { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("micLevel")] public extern double MicLevel { get; }
        [Name("model")] public extern double Model { get; }
        [Name("moveSpeed")] public extern double MoveSpeed { get; }
        [Name("name")] public extern string Name { get; }
        [Name("nativeModel")] public extern double NativeModel { get; }
        [Name("netOwner")] public extern Player NetOwner { get; }
        [Name("nonSpatialVolume")] public extern double NonSpatialVolume { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("seat")] public extern double Seat { get; }
        [Name("spatialVolume")] public extern double SpatialVolume { get; set; }
        [Name("speed")] public extern double Speed { get; }
        [Name("speedVector")] public extern dynamic SpeedVector { get; }
        [Name("strafeSpeed")] public extern double StrafeSpeed { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("syncPos")] public extern dynamic SyncPos { get; }
        [Name("taskData")] public extern string TaskData { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("vehicle")] public extern dynamic Vehicle { get; }
        [Name("visible")] public extern bool Visible { get; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern void DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMetaData")] public extern void DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Template("{this}.getWeaponTintIndex(Program.RuntimeApi.csPlain({0}))")] public extern double GetWeaponTintIndex(object @weapon);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Template("{this}.hasWeaponComponent(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern bool HasWeaponComponent(object @weapon, object @component);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Template("{this}.setBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void SetBodyScale(object @size);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
    }

    [External, Name("Program.RuntimeApi.PlayerLocal")]
    public class PlayerLocal
    {
        private extern PlayerLocal();
        [Template("{0}")] public static extern implicit operator BaseObject(PlayerLocal value);
        [Template("{0}")] public static extern implicit operator WorldObject(PlayerLocal value);
        [Template("{0}")] public static extern implicit operator Entity(PlayerLocal value);
        [Name("aimPos")] public extern dynamic AimPos { get; }
        [Name("alpha")] public extern double Alpha { get; }
        [Name("ammoInClip")] public extern double AmmoInClip { get; }
        [Name("armour")] public extern double Armour { get; }
        [Name("bodyDepth")] public extern double BodyDepth { get; set; }
        [Name("bodyShape")] public extern double BodyShape { get; set; }
        [Name("bodyWidth")] public extern double BodyWidth { get; set; }
        [Name("collision")] public extern bool Collision { get; }
        [Name("currentAmmo")] public extern double CurrentAmmo { get; }
        [Name("currentWeapon")] public extern double CurrentWeapon { get; }
        [Name("currentWeaponComponents")] public extern double[] CurrentWeaponComponents { get; }
        [Name("currentWeaponData")] public extern WeaponData CurrentWeaponData { get; }
        [Name("currentWeaponTintIndex")] public extern double CurrentWeaponTintIndex { get; }
        [Name("dimension")] public extern double Dimension { get; }
        [Name("entityAimingAt")] public extern dynamic EntityAimingAt { get; }
        [Name("entityAimOffset")] public extern dynamic EntityAimOffset { get; }
        [Name("filter")] public extern AudioFilter Filter { get; set; }
        [Name("flashlightActive")] public extern bool FlashlightActive { get; }
        [Name("forwardSpeed")] public extern double ForwardSpeed { get; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("heading")] public extern double Heading { get; }
        [Name("headRot")] public extern dynamic HeadRot { get; }
        [Name("health")] public extern double Health { get; }
        [Name("id")] public extern double Id { get; }
        [Name("interiorId")] public extern double InteriorId { get; }
        [Name("invincible")] public extern bool Invincible { get; }
        [Name("isAiming")] public extern bool IsAiming { get; }
        [Name("isCrouching")] public extern bool IsCrouching { get; }
        [Name("isDead")] public extern bool IsDead { get; }
        [Name("isEnteringVehicle")] public extern bool IsEnteringVehicle { get; }
        [Name("isInCover")] public extern bool IsInCover { get; }
        [Name("isInMelee")] public extern bool IsInMelee { get; }
        [Name("isInRagdoll")] public extern bool IsInRagdoll { get; }
        [Name("isJumping")] public extern bool IsJumping { get; }
        [Name("isLeavingVehicle")] public extern bool IsLeavingVehicle { get; }
        [Name("isOnLadder")] public extern bool IsOnLadder { get; }
        [Name("isParachuting")] public extern bool IsParachuting { get; }
        [Name("isReloading")] public extern bool IsReloading { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isShooting")] public extern bool IsShooting { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStealthy")] public extern bool IsStealthy { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("isSynced")] public extern bool IsSynced { get; }
        [Name("isTalking")] public extern bool IsTalking { get; }
        [Name("maxArmour")] public extern double MaxArmour { get; }
        [Name("maxHealth")] public extern double MaxHealth { get; }
        [Name("maxStamina")] public extern double MaxStamina { get; set; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("micLevel")] public extern double MicLevel { get; }
        [Name("model")] public extern double Model { get; }
        [Name("moveSpeed")] public extern double MoveSpeed { get; }
        [Name("name")] public extern string Name { get; }
        [Name("nativeModel")] public extern double NativeModel { get; }
        [Name("netOwner")] public extern PlayerLocal NetOwner { get; }
        [Name("nonSpatialVolume")] public extern double NonSpatialVolume { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("seat")] public extern double Seat { get; }
        [Name("spatialVolume")] public extern double SpatialVolume { get; set; }
        [Name("speed")] public extern double Speed { get; }
        [Name("speedVector")] public extern dynamic SpeedVector { get; }
        [Name("stamina")] public extern double Stamina { get; set; }
        [Name("strafeSpeed")] public extern double StrafeSpeed { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("taskData")] public extern string TaskData { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("vehicle")] public extern VehicleRef Vehicle { get; }
        [Name("visible")] public extern bool Visible { get; }
        [Name("weapon")] public extern double Weapon { get; }
        [Name("weapons")] public extern dynamic[] Weapons { get; }
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("clearBodyScalePreview")] public extern void ClearBodyScalePreview();
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern void DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMetaData")] public extern void DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Template("{this}.getWeaponAmmo(Program.RuntimeApi.csPlain({0}))")] public extern double GetWeaponAmmo(object @weapon);
        [Template("{this}.getWeaponComponents(Program.RuntimeApi.csPlain({0}))")] public extern double[] GetWeaponComponents(object @weapon);
        [Template("{this}.getWeaponTintIndex(Program.RuntimeApi.csPlain({0}))")] public extern double GetWeaponTintIndex(object @weapon);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Template("{this}.hasWeapon(Program.RuntimeApi.csPlain({0}))")] public extern bool HasWeapon(object @weapon);
        [Template("{this}.hasWeaponComponent(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern bool HasWeaponComponent(object @weapon, object @component);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Template("{this}.previewBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void PreviewBodyScale(object @size);
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Template("{this}.setBodyScale(Program.RuntimeApi.csPlain({0}))")] public extern void SetBodyScale(object @size);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
        [Name("setWardrobePreview")] public extern void SetWardrobePreview(bool @active);
    }

    [External, Name("Program.RuntimeApi.PointBlip")]
    public class PointBlip
    {
        [Template("{0}")] public static extern implicit operator BaseObject(PointBlip value);
        [Template("{0}")] public static extern implicit operator WorldObject(PointBlip value);
        [Template("{0}")] public static extern implicit operator Blip(PointBlip value);
        public extern PointBlip(double @x, double @y, double @z);
        public extern PointBlip(object @pos);
        public extern PointBlip(Entity @entity);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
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
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; }
        [Name("isHiddenOnLegend")] public extern bool IsHiddenOnLegend { get; set; }
        [Name("isMinimalOnEdge")] public extern bool IsMinimalOnEdge { get; set; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isShortHeightThreshold")] public extern bool IsShortHeightThreshold { get; set; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("name")] public extern string Name { get; set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("refCount")] public extern double RefCount { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern double RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("secondaryColor")] public extern dynamic SecondaryColor { get; [Template("{this}.secondaryColor = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("useHeightIndicatorOnEdge")] public extern bool UseHeightIndicatorOnEdge { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.Profiler")]
    public class Profiler
    {
        public extern Profiler();
        [Name("clientEvents")] public static extern double ClientEvents { get; }
        [Name("dispatchedEvents")] public static extern double DispatchedEvents { get; }
        [Name("fps")] public static extern double Fps { get; }
        [Name("heapStats")] public static extern dynamic HeapStats { get; }
        [Name("nativeCalls")] public static extern double NativeCalls { get; }
        [Name("profilesRunning")] public static extern double ProfilesRunning { get; }
        [Name("samplingInterval")] public static extern double SamplingInterval { get; set; }
        [Name("stats")] public static extern dynamic Stats { get; }
        [Name("tickMs")] public static extern double TickMs { get; }
        [Name("webviews")] public static extern double Webviews { get; }
        [Name("getMemoryProfile")] public static extern dynamic GetMemoryProfile();
        [Name("startProfiling")] public static extern void StartProfiling(string @profileName);
        [Name("startProfiling")] public static extern void StartProfiling();
        [Name("stopProfiling")] public static extern dynamic StopProfiling(string @profileName);
        [Name("stopProfiling")] public static extern dynamic StopProfiling();
        [Name("timeEnd")] public extern double TimeEnd(string @name);
        [Name("timeStart")] public extern void TimeStart(string @name);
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
        public extern RadiusBlip(double @x, double @y, double @z, double @radius);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("asMissionCreator")] public extern bool AsMissionCreator { get; set; }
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
        [Name("highDetail")] public extern bool HighDetail { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isAttached")] public extern bool IsAttached { get; }
        [Name("isFriendly")] public extern bool IsFriendly { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; }
        [Name("isHiddenOnLegend")] public extern bool IsHiddenOnLegend { get; set; }
        [Name("isMinimalOnEdge")] public extern bool IsMinimalOnEdge { get; set; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isShortHeightThreshold")] public extern bool IsShortHeightThreshold { get; set; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("name")] public extern string Name { get; set; }
        [Name("number")] public extern double Number { get; set; }
        [Name("outlineIndicatorVisible")] public extern bool OutlineIndicatorVisible { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("priority")] public extern double Priority { get; set; }
        [Name("pulse")] public extern bool Pulse { get; set; }
        [Name("radius")] public extern double Radius { get; set; }
        [Name("refCount")] public extern double RefCount { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("route")] public extern bool Route { get; set; }
        [Name("routeColor")] public extern double RouteColor { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("secondaryColor")] public extern dynamic SecondaryColor { get; [Template("{this}.secondaryColor = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("shortRange")] public extern bool ShortRange { get; set; }
        [Name("showCone")] public extern bool ShowCone { get; set; }
        [Name("shrinked")] public extern bool Shrinked { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("sprite")] public extern double Sprite { get; set; }
        [Name("tickVisible")] public extern bool TickVisible { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("useHeightIndicatorOnEdge")] public extern bool UseHeightIndicatorOnEdge { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("fade")] public extern void Fade(double @opacity, double @duration);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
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
        [Name("optionalPermissions")] public extern string[] OptionalPermissions { get; }
        [Name("requiredPermissions")] public extern string[] RequiredPermissions { get; }
        [Name("type")] public extern string Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("get")] public static extern Resource Get(string @name);
        [Name("getByName")] public static extern Resource GetByName(string @name);
        [Name("getPath")] public static extern string GetPath(string @name, string @relativePath);
        [Name("getPath")] public static extern string GetPath(string @name);
        [Name("resolveAsset")] public static extern string ResolveAsset(string @name, string @path);
    }

    [External, Name("Program.RuntimeApi.RmlDocument")]
    public class RmlDocument
    {
        [Template("{0}")] public static extern implicit operator BaseObject(RmlDocument value);
        public extern RmlDocument(string @url);
        [Name("all")] public static extern RmlDocument[] All { get; }
        [Name("absoluteLeft")] public extern double AbsoluteLeft { get; }
        [Name("absoluteOffset")] public extern Vector2 AbsoluteOffset { get; }
        [Name("absoluteTop")] public extern double AbsoluteTop { get; }
        [Name("attributes")] public extern dynamic Attributes { get; }
        [Name("baseline")] public extern double Baseline { get; }
        [Name("body")] public extern RmlDocument Body { get; }
        [Name("childCount")] public extern double ChildCount { get; }
        [Name("childNodes")] public extern RmlElement[] ChildNodes { get; }
        [Name("classList")] public extern string[] ClassList { get; }
        [Name("clientHeight")] public extern double ClientHeight { get; }
        [Name("clientLeft")] public extern double ClientLeft { get; }
        [Name("clientTop")] public extern double ClientTop { get; }
        [Name("clientWidth")] public extern double ClientWidth { get; }
        [Name("containingBlock")] public extern Vector2 ContainingBlock { get; }
        [Name("firstChild")] public extern RmlElement FirstChild { get; }
        [Name("focusedElement")] public extern RmlElement FocusedElement { get; }
        [Name("hasChildren")] public extern bool HasChildren { get; }
        [Name("id")] public extern double Id { get; }
        [Name("innerRML")] public extern string InnerRML { get; set; }
        [Name("isModal")] public extern bool IsModal { get; }
        [Name("isOwned")] public extern bool IsOwned { get; }
        [Name("isVisible")] public extern bool IsVisible { get; }
        [Name("lastChild")] public extern RmlElement LastChild { get; }
        [Name("nextSibling")] public extern RmlElement NextSibling { get; }
        [Name("offsetHeight")] public extern double OffsetHeight { get; }
        [Name("offsetLeft")] public extern double OffsetLeft { get; }
        [Name("offsetTop")] public extern double OffsetTop { get; }
        [Name("offsetWidth")] public extern double OffsetWidth { get; }
        [Name("ownerDocument")] public extern RmlDocument OwnerDocument { get; }
        [Name("parent")] public extern RmlElement Parent { get; }
        [Name("previousSibling")] public extern RmlElement PreviousSibling { get; }
        [Name("pseudoClassList")] public extern string[] PseudoClassList { get; }
        [Name("relativeOffset")] public extern Vector2 RelativeOffset { get; }
        [Name("rmlId")] public extern string RmlId { get; set; }
        [Name("scrollHeight")] public extern double ScrollHeight { get; }
        [Name("scrollLeft")] public extern double ScrollLeft { get; set; }
        [Name("scrollTop")] public extern double ScrollTop { get; set; }
        [Name("scrollWidth")] public extern double ScrollWidth { get; }
        [Name("sourceUrl")] public extern string SourceUrl { get; }
        [Name("style")] public extern dynamic Style { get; [Template("{this}.style = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tagName")] public extern string TagName { get; }
        [Name("title")] public extern string Title { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("zIndex")] public extern double ZIndex { get; }
        [Name("getByID")] public static extern RmlDocument GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("addClass")] public extern bool AddClass(string @name);
        [Name("addPseudoClass")] public extern bool AddPseudoClass(string @name);
        [Name("appendChild")] public extern void AppendChild(RmlElement @child);
        [Name("blur")] public extern void Blur();
        [Name("click")] public extern void Click();
        [Name("closest")] public extern RmlElement Closest(string @selectors);
        [Name("createElement")] public extern RmlElement CreateElement(string @tag);
        [Name("createTextNode")] public extern RmlElement CreateTextNode(string @text);
        [Name("destroy")] public extern void Destroy();
        [Name("focus")] public extern bool Focus();
        [Name("getAttribute")] public extern string GetAttribute(string @name);
        [Name("getAttributes")] public extern dynamic GetAttributes();
        [Name("getClassList")] public extern string[] GetClassList();
        [Name("getElementById")] public extern RmlElement GetElementById(string @id);
        [Name("getElementByID")] public extern RmlElement GetElementByID(string @id);
        [Name("getElementsByClassName")] public extern RmlElement[] GetElementsByClassName(string @name);
        [Name("getElementsByTagName")] public extern RmlElement[] GetElementsByTagName(string @tag);
        [Template("{this}.getEventListeners(Program.RuntimeApi.csPlain({0}))")] public extern dynamic GetEventListeners(object @eventName);
        [Name("getEventListeners")] public extern dynamic GetEventListeners();
        [Name("getLocalProperty")] public extern string GetLocalProperty(string @name);
        [Name("getProperty")] public extern string GetProperty(string @name);
        [Name("getPropertyAbsoluteValue")] public extern double GetPropertyAbsoluteValue(string @name);
        [Name("getPseudoClassList")] public extern string[] GetPseudoClassList();
        [Name("hasAttribute")] public extern bool HasAttribute(string @name);
        [Name("hasClass")] public extern bool HasClass(string @name);
        [Name("hasLocalProperty")] public extern bool HasLocalProperty(string @name);
        [Name("hasProperty")] public extern bool HasProperty(string @name);
        [Name("hasPseudoClass")] public extern bool HasPseudoClass(string @name);
        [Name("hide")] public extern void Hide();
        [Name("insertBefore")] public extern void InsertBefore(RmlElement @child, RmlElement @adjacent);
        [Template("{this}.isPointWithinElement(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointWithinElement(object @point);
        [Template("{this}.off({0}, Program.RuntimeApi.csPlain({1}))")] public extern void Off(string @eventName, object @handler);
        [Template("{this}.on({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle On(string @eventName, object @handler);
        [Template("{this}.once({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle Once(string @eventName, object @handler);
        [Name("querySelector")] public extern RmlElement QuerySelector(string @selector);
        [Name("querySelectorAll")] public extern RmlElement[] QuerySelectorAll(string @selector);
        [Name("removeAttribute")] public extern bool RemoveAttribute(string @name);
        [Name("removeChild")] public extern void RemoveChild(RmlElement @child);
        [Name("removeClass")] public extern bool RemoveClass(string @name);
        [Name("removeProperty")] public extern bool RemoveProperty(string @name);
        [Name("removePseudoClass")] public extern bool RemovePseudoClass(string @name);
        [Name("replaceChild")] public extern void ReplaceChild(RmlElement @newElement, RmlElement @oldElement);
        [Name("scrollIntoView")] public extern void ScrollIntoView(bool @alignToTop);
        [Name("scrollIntoView")] public extern void ScrollIntoView();
        [Name("setAttribute")] public extern void SetAttribute(string @name, string @value);
        [Template("{this}.setOffset({0}, Program.RuntimeApi.csPlain({1}), {2})")] public extern void SetOffset(RmlElement @element, object @offset, bool @fixed);
        [Template("{this}.setOffset({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetOffset(RmlElement @element, object @offset);
        [Name("setProperty")] public extern bool SetProperty(string @name, string @value);
        [Name("show")] public extern void Show(bool @isModal, bool @focused);
        [Name("show")] public extern void Show(bool @isModal);
        [Name("show")] public extern void Show();
        [Name("update")] public extern void Update();
    }

    [External, Name("Program.RuntimeApi.RmlElement")]
    public class RmlElement
    {
        private extern RmlElement();
        [Template("{0}")] public static extern implicit operator BaseObject(RmlElement value);
        [Name("absoluteLeft")] public extern double AbsoluteLeft { get; }
        [Name("absoluteOffset")] public extern Vector2 AbsoluteOffset { get; }
        [Name("absoluteTop")] public extern double AbsoluteTop { get; }
        [Name("attributes")] public extern dynamic Attributes { get; }
        [Name("baseline")] public extern double Baseline { get; }
        [Name("childCount")] public extern double ChildCount { get; }
        [Name("childNodes")] public extern RmlElement[] ChildNodes { get; }
        [Name("classList")] public extern string[] ClassList { get; }
        [Name("clientHeight")] public extern double ClientHeight { get; }
        [Name("clientLeft")] public extern double ClientLeft { get; }
        [Name("clientTop")] public extern double ClientTop { get; }
        [Name("clientWidth")] public extern double ClientWidth { get; }
        [Name("containingBlock")] public extern Vector2 ContainingBlock { get; }
        [Name("firstChild")] public extern RmlElement FirstChild { get; }
        [Name("focusedElement")] public extern RmlElement FocusedElement { get; }
        [Name("hasChildren")] public extern bool HasChildren { get; }
        [Name("id")] public extern double Id { get; }
        [Name("innerRML")] public extern string InnerRML { get; set; }
        [Name("isOwned")] public extern bool IsOwned { get; }
        [Name("isVisible")] public extern bool IsVisible { get; }
        [Name("lastChild")] public extern RmlElement LastChild { get; }
        [Name("nextSibling")] public extern RmlElement NextSibling { get; }
        [Name("offsetHeight")] public extern double OffsetHeight { get; }
        [Name("offsetLeft")] public extern double OffsetLeft { get; }
        [Name("offsetTop")] public extern double OffsetTop { get; }
        [Name("offsetWidth")] public extern double OffsetWidth { get; }
        [Name("ownerDocument")] public extern RmlDocument OwnerDocument { get; }
        [Name("parent")] public extern RmlElement Parent { get; }
        [Name("previousSibling")] public extern RmlElement PreviousSibling { get; }
        [Name("pseudoClassList")] public extern string[] PseudoClassList { get; }
        [Name("relativeOffset")] public extern Vector2 RelativeOffset { get; }
        [Name("rmlId")] public extern string RmlId { get; set; }
        [Name("scrollHeight")] public extern double ScrollHeight { get; }
        [Name("scrollLeft")] public extern double ScrollLeft { get; set; }
        [Name("scrollTop")] public extern double ScrollTop { get; set; }
        [Name("scrollWidth")] public extern double ScrollWidth { get; }
        [Name("style")] public extern dynamic Style { get; [Template("{this}.style = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("tagName")] public extern string TagName { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("zIndex")] public extern double ZIndex { get; }
        [Name("getByID")] public static extern dynamic GetByID(double @type, double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @type, double @remoteId);
        [Name("addClass")] public extern bool AddClass(string @name);
        [Name("addPseudoClass")] public extern bool AddPseudoClass(string @name);
        [Name("appendChild")] public extern void AppendChild(RmlElement @child);
        [Name("blur")] public extern void Blur();
        [Name("click")] public extern void Click();
        [Name("closest")] public extern RmlElement Closest(string @selectors);
        [Name("destroy")] public extern void Destroy();
        [Name("focus")] public extern bool Focus();
        [Name("getAttribute")] public extern string GetAttribute(string @name);
        [Name("getAttributes")] public extern dynamic GetAttributes();
        [Name("getClassList")] public extern string[] GetClassList();
        [Name("getElementById")] public extern RmlElement GetElementById(string @id);
        [Name("getElementByID")] public extern RmlElement GetElementByID(string @id);
        [Name("getElementsByClassName")] public extern RmlElement[] GetElementsByClassName(string @name);
        [Name("getElementsByTagName")] public extern RmlElement[] GetElementsByTagName(string @tag);
        [Template("{this}.getEventListeners(Program.RuntimeApi.csPlain({0}))")] public extern dynamic GetEventListeners(object @eventName);
        [Name("getEventListeners")] public extern dynamic GetEventListeners();
        [Name("getLocalProperty")] public extern string GetLocalProperty(string @name);
        [Name("getProperty")] public extern string GetProperty(string @name);
        [Name("getPropertyAbsoluteValue")] public extern double GetPropertyAbsoluteValue(string @name);
        [Name("getPseudoClassList")] public extern string[] GetPseudoClassList();
        [Name("hasAttribute")] public extern bool HasAttribute(string @name);
        [Name("hasClass")] public extern bool HasClass(string @name);
        [Name("hasLocalProperty")] public extern bool HasLocalProperty(string @name);
        [Name("hasProperty")] public extern bool HasProperty(string @name);
        [Name("hasPseudoClass")] public extern bool HasPseudoClass(string @name);
        [Name("insertBefore")] public extern void InsertBefore(RmlElement @child, RmlElement @adjacent);
        [Template("{this}.isPointWithinElement(Program.RuntimeApi.csPlain({0}))")] public extern bool IsPointWithinElement(object @point);
        [Template("{this}.off({0}, Program.RuntimeApi.csPlain({1}))")] public extern void Off(string @eventName, object @handler);
        [Template("{this}.on({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle On(string @eventName, object @handler);
        [Template("{this}.once({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle Once(string @eventName, object @handler);
        [Name("querySelector")] public extern RmlElement QuerySelector(string @selector);
        [Name("querySelectorAll")] public extern RmlElement[] QuerySelectorAll(string @selector);
        [Name("removeAttribute")] public extern bool RemoveAttribute(string @name);
        [Name("removeChild")] public extern void RemoveChild(RmlElement @child);
        [Name("removeClass")] public extern bool RemoveClass(string @name);
        [Name("removeProperty")] public extern bool RemoveProperty(string @name);
        [Name("removePseudoClass")] public extern bool RemovePseudoClass(string @name);
        [Name("replaceChild")] public extern void ReplaceChild(RmlElement @newElement, RmlElement @oldElement);
        [Name("scrollIntoView")] public extern void ScrollIntoView(bool @alignToTop);
        [Name("scrollIntoView")] public extern void ScrollIntoView();
        [Name("setAttribute")] public extern void SetAttribute(string @name, string @value);
        [Template("{this}.setOffset({0}, Program.RuntimeApi.csPlain({1}), {2})")] public extern void SetOffset(RmlElement @element, object @offset, bool @fixed);
        [Template("{this}.setOffset({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetOffset(RmlElement @element, object @offset);
        [Name("setProperty")] public extern bool SetProperty(string @name, string @value);
    }

    [External, Name("Program.RuntimeApi.TextLabel")]
    public class TextLabel
    {
        [Template("{0}")] public static extern implicit operator BaseObject(TextLabel value);
        [Template("{0}")] public static extern implicit operator WorldObject(TextLabel value);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale, object @pos, object @rot, object @color, double @outlineWidth, object @outlineColor, bool @useStreaming, double @streamingDistance);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale, object @pos, object @rot, object @color, double @outlineWidth, object @outlineColor, bool @useStreaming);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale, object @pos, object @rot, object @color, double @outlineWidth, object @outlineColor);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale, object @pos, object @rot, object @color, double @outlineWidth);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale, object @pos, object @rot, object @color);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale, object @pos, object @rot);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale, object @pos);
        public extern TextLabel(string @text, string @fontName, double @fontSize, double @scale);
        public extern TextLabel(string @text, string @fontName, double @fontSize);
        public extern TextLabel(string @text, string @fontName);
        public extern TextLabel(string @text, double @fontId, object @pos, double @scale, object @color, bool @outline, double @dimension);
        public extern TextLabel(string @text, double @fontId, object @pos, double @scale, object @color, bool @outline);
        public extern TextLabel(string @text, double @fontId, object @pos, double @scale, object @color);
        public extern TextLabel(string @text, double @fontId, object @pos, double @scale);
        public extern TextLabel(string @text, double @fontId, object @pos);
        public extern TextLabel(string @text, double @fontId);
        public extern TextLabel(string @text);
        [Name("all")] public static extern dynamic[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("align")] public extern double Align { get; set; }
        [Name("color")] public extern dynamic Color { get; [Template("{this}.color = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("faceCamera")] public extern bool FaceCamera { get; set; }
        [Name("font")] public extern dynamic Font { get; [Template("{this}.font = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("fontSize")] public extern double FontSize { get; set; }
        [Name("id")] public extern double Id { get; set; }
        [Name("isGlobal")] public extern bool IsGlobal { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("outlineColor")] public extern dynamic OutlineColor { get; [Template("{this}.outlineColor = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("outlineWidth")] public extern double OutlineWidth { get; set; }
        [Name("pos")] public extern Vector3 Pos { get; set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("target")] public extern dynamic Target { get; }
        [Name("text")] public extern string Text { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern dynamic Get(double @id);
        [Name("getByID")] public static extern dynamic GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @id);
        [Name("destroy")] public extern void Destroy();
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
        public extern UtilsInterval(Action @callback, double @ms);
        public extern UtilsInterval(Action @callback);
        [Name("id")] public extern double Id { get; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.Keybind")]
    public class UtilsKeybind
    {
        public extern UtilsKeybind(object @keyCode, Action @callback, string @eventType);
        public extern UtilsKeybind(object @keyCode, Action @callback);
        [Name("eventType")] public extern string EventType { get; set; }
        [Name("keys")] public extern dynamic Keys { get; [Template("{this}.keys = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.Marker")]
    public class UtilsMarker
    {
        public extern UtilsMarker(object @pos, object @options);
        public extern UtilsMarker(object @pos);
        [Name("bobUpAndDown")] public extern bool BobUpAndDown { get; set; }
        [Name("color")] public extern dynamic Color { get; [Template("{this}.color = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("dir")] public extern dynamic Dir { get; [Template("{this}.dir = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("drawOnEnts")] public extern bool DrawOnEnts { get; set; }
        [Name("faceCamera")] public extern bool FaceCamera { get; set; }
        [Name("p19")] public extern double P19 { get; set; }
        [Name("pos")] public extern dynamic Pos { get; [Template("{this}.pos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("rot")] public extern dynamic Rot { get; [Template("{this}.rot = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("rotate")] public extern bool Rotate { get; set; }
        [Name("scale")] public extern dynamic Scale { get; [Template("{this}.scale = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("textureDict")] public extern string TextureDict { get; set; }
        [Name("textureName")] public extern string TextureName { get; set; }
        [Name("type")] public extern double Type { get; set; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("destroy")] public extern void Destroy();
        [Name("drawThisFrame")] public extern void DrawThisFrame();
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
        public extern UtilsTimeout(Action @callback, double @ms);
        public extern UtilsTimeout(Action @callback);
        [Name("id")] public extern double Id { get; }
        [Name("destroy")] public extern void Destroy();
    }

    [External, Name("Program.RuntimeApi.Utils.Timer")]
    public class UtilsTimer
    {
        public extern UtilsTimer(Action @callback, double @ms, bool @once);
        public extern UtilsTimer(Action @callback, double @ms);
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
        [Name("angleTo")] public extern double AngleTo(double @x, double @y);
        [Template("{this}.angleTo(Program.RuntimeApi.csPlain({0}))")] public extern double AngleTo(object @value);
        [Name("angleToDegrees")] public extern double AngleToDegrees(double @x, double @y);
        [Template("{this}.angleToDegrees(Program.RuntimeApi.csPlain({0}))")] public extern double AngleToDegrees(object @value);
        [Name("distanceTo")] public extern double DistanceTo(double @x, double @y);
        [Template("{this}.distanceTo(Program.RuntimeApi.csPlain({0}))")] public extern double DistanceTo(object @value);
        [Name("distanceToSquared")] public extern double DistanceToSquared(double @x, double @y);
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
        [Template("{this}.add(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Add(object @value);
        [Name("angleTo")] public extern double AngleTo(double @x, double @y, double @z);
        [Template("{this}.angleTo(Program.RuntimeApi.csPlain({0}))")] public extern double AngleTo(object @value);
        [Name("angleToDegrees")] public extern double AngleToDegrees(double @x, double @y, double @z);
        [Template("{this}.angleToDegrees(Program.RuntimeApi.csPlain({0}))")] public extern double AngleToDegrees(object @value);
        [Name("cross")] public extern Vector3 Cross(double @x, double @y, double @z);
        [Template("{this}.cross(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Cross(object @value);
        [Name("distanceTo")] public extern double DistanceTo(double @x, double @y, double @z);
        [Template("{this}.distanceTo(Program.RuntimeApi.csPlain({0}))")] public extern double DistanceTo(object @value);
        [Name("distanceToSquared")] public extern double DistanceToSquared(double @x, double @y, double @z);
        [Template("{this}.distanceToSquared(Program.RuntimeApi.csPlain({0}))")] public extern double DistanceToSquared(object @value);
        [Name("div")] public extern Vector3 Div(double @x, double @y, double @z);
        [Template("{this}.div(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Div(object @value);
        [Name("dot")] public extern double Dot(double @x, double @y, double @z);
        [Template("{this}.dot(Program.RuntimeApi.csPlain({0}))")] public extern double Dot(object @value);
        [Name("inverse")] public extern Vector3 Inverse();
        [Template("{this}.isInRange(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern bool IsInRange(object @value, object @range);
        [Name("isInRange")] public extern bool IsInRange(double @range, double @x, double @y, double @z);
        [Template("{this}.lerp(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern Vector3 Lerp(object @value, object @ratio);
        [Name("lerp")] public extern Vector3 Lerp(double @ratio, double @x, double @y, double @z);
        [Name("mul")] public extern Vector3 Mul(double @x, double @y, double @z);
        [Template("{this}.mul(Program.RuntimeApi.csPlain({0}))")] public extern Vector3 Mul(object @value);
        [Name("negative")] public extern Vector3 Negative();
        [Name("normalize")] public extern Vector3 Normalize();
        [Name("sub")] public extern Vector3 Sub(double @x, double @y, double @z);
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
        [Name("streamedIn")] public static extern VehicleRef[] StreamedIn { get; }
        [Name("absLight")] public extern bool AbsLight { get; set; }
        [Name("alpha")] public extern double Alpha { get; }
        [Name("batteryLight")] public extern bool BatteryLight { get; set; }
        [Name("collision")] public extern bool Collision { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("engineHealth")] public extern double EngineHealth { get; }
        [Name("engineLight")] public extern bool EngineLight { get; set; }
        [Name("engineOn")] public extern bool EngineOn { get; }
        [Name("engineTemperature")] public extern double EngineTemperature { get; set; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("fuelLevel")] public extern double FuelLevel { get; set; }
        [Name("gear")] public extern double Gear { get; set; }
        [Name("handling")] public extern HandlingData Handling { get; }
        [Name("heading")] public extern double Heading { get; }
        [Name("id")] public extern double Id { get; }
        [Name("indicatorLights")] public extern double IndicatorLights { get; set; }
        [Name("isDead")] public extern bool IsDead { get; }
        [Name("isDestroyed")] public extern bool IsDestroyed { get; }
        [Name("isNative")] public extern bool IsNative { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("lockState")] public extern double LockState { get; }
        [Name("maxGear")] public extern double MaxGear { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("model")] public extern double Model { get; }
        [Name("nativeModel")] public extern double NativeModel { get; }
        [Name("netOwner")] public extern dynamic NetOwner { get; }
        [Name("oilLevel")] public extern double OilLevel { get; set; }
        [Name("oilLight")] public extern bool OilLight { get; set; }
        [Name("petrolLight")] public extern bool PetrolLight { get; set; }
        [Name("petrolTankHealth")] public extern double PetrolTankHealth { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("rpm")] public extern double Rpm { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("seatCount")] public extern double SeatCount { get; }
        [Name("speed")] public extern double Speed { get; }
        [Name("speedVector")] public extern dynamic SpeedVector { get; }
        [Name("steeringAngle")] public extern double SteeringAngle { get; set; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; }
        [Name("wheelsCount")] public extern double WheelsCount { get; }
        [Name("get")] public static extern VehicleRef Get(double @id);
        [Name("getByID")] public static extern VehicleRef GetByID(double @id);
        [Name("getByRemoteID")] public static extern VehicleRef GetByRemoteID(double @id);
        [Name("getByScriptID")] public static extern dynamic GetByScriptID(double @scriptID);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern void DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMetaData")] public extern void DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("getWheelCamber")] public extern double GetWheelCamber(double @wheel);
        [Name("getWheelConfigFlag")] public extern bool GetWheelConfigFlag(double @wheel, double @flag);
        [Name("getWheelDynamicFlag")] public extern bool GetWheelDynamicFlag(double @wheel, double @flag);
        [Name("getWheelHeight")] public extern double GetWheelHeight(double @wheel);
        [Name("getWheelRimRadius")] public extern double GetWheelRimRadius(double @wheel);
        [Name("getWheelSurfaceMaterial")] public extern double GetWheelSurfaceMaterial(double @wheel);
        [Name("getWheelTrackWidth")] public extern double GetWheelTrackWidth(double @wheel);
        [Name("getWheelTyreRadius")] public extern double GetWheelTyreRadius(double @wheel);
        [Name("getWheelTyreWidth")] public extern double GetWheelTyreWidth(double @wheel);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("resetDashboardLights")] public extern void ResetDashboardLights();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Name("setBurnout")] public extern void SetBurnout(bool @toggle);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Name("setupTransmission")] public extern void SetupTransmission();
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
        [Name("setWheelCamber")] public extern void SetWheelCamber(double @wheel, double @value);
        [Name("setWheelConfigFlag")] public extern void SetWheelConfigFlag(double @wheel, double @flag, bool @value);
        [Name("setWheelDynamicFlag")] public extern void SetWheelDynamicFlag(double @wheel, double @flag, bool @value);
        [Name("setWheelHeight")] public extern void SetWheelHeight(double @wheel, double @value);
        [Name("setWheelRimRadius")] public extern void SetWheelRimRadius(double @wheel, double @value);
        [Name("setWheelTrackWidth")] public extern void SetWheelTrackWidth(double @wheel, double @value);
        [Name("setWheelTyreRadius")] public extern void SetWheelTyreRadius(double @wheel, double @value);
        [Name("setWheelTyreWidth")] public extern void SetWheelTyreWidth(double @wheel, double @value);
    }

    [External, Name("Program.RuntimeApi.VirtualEntity")]
    public class VirtualEntity
    {
        private extern VirtualEntity();
        [Template("{0}")] public static extern implicit operator BaseObject(VirtualEntity value);
        [Template("{0}")] public static extern implicit operator WorldObject(VirtualEntity value);
        [Name("all")] public static extern VirtualEntity[] All { get; }
        [Name("streamedIn")] public static extern VirtualEntity[] StreamedIn { get; }
        [Name("alpha")] public extern double Alpha { get; }
        [Name("collision")] public extern bool Collision { get; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("frozen")] public extern bool Frozen { get; }
        [Name("group")] public extern VirtualEntityGroup Group { get; }
        [Name("groupId")] public extern double GroupId { get; }
        [Name("heading")] public extern double Heading { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isDead")] public extern bool IsDead { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("nativeModel")] public extern double NativeModel { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern Vector3 Rot { get; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("speed")] public extern double Speed { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("get")] public static extern VirtualEntity Get(double @id);
        [Name("getByRemoteID")] public static extern VirtualEntity GetByRemoteID(double @id);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("deleteStreamSyncedMetaData")] public extern void DeleteStreamSyncedMetaData(string @key);
        [Name("deleteSyncedMetaData")] public extern void DeleteSyncedMetaData(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("resetAlpha")] public extern dynamic ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Template("{this}.setStreamSyncedMetaData({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetStreamSyncedMetaData(string @key, object @value);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
    }

    [External, Name("Program.RuntimeApi.VirtualEntityGroup")]
    public class VirtualEntityGroup
    {
        private extern VirtualEntityGroup();
        [Template("{0}")] public static extern implicit operator BaseObject(VirtualEntityGroup value);
        [Name("all")] public static extern VirtualEntityGroup[] All { get; }
        [Name("id")] public extern double Id { get; }
        [Name("maxEntitiesInStream")] public extern double MaxEntitiesInStream { get; }
        [Name("maxStreamingDistance")] public extern double MaxStreamingDistance { get; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("streamedIn")] public extern VirtualEntity[] StreamedIn { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("cellKey")] public static extern string CellKey(double @x, double @y, double @cellSize);
        [Name("cellKey")] public static extern string CellKey(double @x, double @y);
        [Name("get")] public static extern VirtualEntityGroup Get(double @id);
        [Name("getByID")] public static extern VirtualEntityGroup GetByID(double @id);
        [Name("getByRemoteID")] public static extern VirtualEntityGroup GetByRemoteID(double @id);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
    }

    [External, Name("Program.RuntimeApi.VoiceChannel")]
    public class VoiceChannel
    {
        private extern VoiceChannel();
        [Name("filter")] public extern AudioFilter Filter { get; }
        [Name("maxDistance")] public extern double MaxDistance { get; }
        [Name("members")] public extern double[] Members { get; }
        [Name("muted")] public extern double[] Muted { get; }
        [Name("spatial")] public extern bool Spatial { get; }
        [Name("volume")] public extern double Volume { get; set; }
        [Name("getByID")] public static extern VoiceChannel GetByID(double @id);
        [Name("getPlayers")] public extern Player[] GetPlayers();
        [Name("isActive")] public extern bool IsActive();
    }

    [External, Name("Program.RuntimeApi.WeaponData")]
    public class WeaponData
    {
        private extern WeaponData();
        [Name("allHashes")] public static extern double[] AllHashes { get; }
        [Name("accuracySpread")] public extern double AccuracySpread { get; set; }
        [Name("animReloadRate")] public extern double AnimReloadRate { get; set; }
        [Name("clipSize")] public extern double ClipSize { get; }
        [Name("damage")] public extern double Damage { get; set; }
        [Name("headshotDamageModifier")] public extern double HeadshotDamageModifier { get; set; }
        [Name("lockOnRange")] public extern double LockOnRange { get; set; }
        [Name("modelHash")] public extern double ModelHash { get; }
        [Name("nameHash")] public extern double NameHash { get; }
        [Name("playerDamageModifier")] public extern double PlayerDamageModifier { get; set; }
        [Name("range")] public extern double Range { get; set; }
        [Name("recoilAccuracyMax")] public extern double RecoilAccuracyMax { get; set; }
        [Name("recoilAccuracyToAllowHeadshotPlayer")] public extern double RecoilAccuracyToAllowHeadshotPlayer { get; set; }
        [Name("recoilRecoveryRate")] public extern double RecoilRecoveryRate { get; set; }
        [Name("recoilShakeAmplitude")] public extern double RecoilShakeAmplitude { get; set; }
        [Name("timeBetweenShots")] public extern double TimeBetweenShots { get; }
        [Name("vehicleReloadTime")] public extern double VehicleReloadTime { get; set; }
        [Template("Program.RuntimeApi.WeaponData.getForHash(Program.RuntimeApi.csPlain({0}))")] public static extern WeaponData GetForHash(object @weaponHash);
    }

    [External, Name("Program.RuntimeApi.WeaponObject")]
    public class WeaponObject
    {
        [Template("{0}")] public static extern implicit operator BaseObject(WeaponObject value);
        public extern WeaponObject(object @weapon, object @pos, object @rot, object @model, double @ammoCount, bool @createDefaultComponents, double @scale, bool @useStreaming, double @streamingDistance);
        public extern WeaponObject(object @weapon, object @pos, object @rot, object @model, double @ammoCount, bool @createDefaultComponents, double @scale, bool @useStreaming);
        public extern WeaponObject(object @weapon, object @pos, object @rot, object @model, double @ammoCount, bool @createDefaultComponents, double @scale);
        public extern WeaponObject(object @weapon, object @pos, object @rot, object @model, double @ammoCount, bool @createDefaultComponents);
        public extern WeaponObject(object @weapon, object @pos, object @rot, object @model, double @ammoCount);
        public extern WeaponObject(object @weapon, object @pos, object @rot, object @model);
        public extern WeaponObject(object @weapon, object @pos, object @rot);
        public extern WeaponObject(object @weapon, object @pos);
        [Name("all")] public static extern WeaponObject[] All { get; }
        [Name("allWorld")] public static extern LocalObject[] AllWorld { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("alpha")] public extern double Alpha { get; set; }
        [Name("collision")] public extern bool Collision { get; set; }
        [Name("dimension")] public extern double Dimension { get; set; }
        [Name("dynamic")] public extern bool Dynamic { get; }
        [Name("frozen")] public extern bool Frozen { get; set; }
        [Name("hasGravity")] public extern bool HasGravity { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isCollisionEnabled")] public extern bool IsCollisionEnabled { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("isWeaponObject")] public extern bool IsWeaponObject { get; }
        [Name("isWorldObject")] public extern bool IsWorldObject { get; }
        [Name("lodDistance")] public extern double LodDistance { get; set; }
        [Name("metaData")] public extern dynamic MetaData { get; }
        [Name("model")] public extern dynamic Model { get; [Template("{this}.model = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("netOwner")] public extern dynamic NetOwner { get; }
        [Name("pos")] public extern dynamic Pos { get; [Template("{this}.pos = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("positionFrozen")] public extern bool PositionFrozen { get; set; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("rot")] public extern dynamic Rot { get; [Template("{this}.rot = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("scale")] public extern double Scale { get; set; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("streamed")] public extern bool Streamed { get; }
        [Name("streamingDistance")] public extern double StreamingDistance { get; }
        [Name("streamSyncedMetaData")] public extern dynamic StreamSyncedMetaData { get; }
        [Name("textureVariation")] public extern double TextureVariation { get; set; }
        [Name("tintIndex")] public extern double TintIndex { get; set; }
        [Name("type")] public extern double Type { get; }
        [Name("useStreaming")] public extern bool UseStreaming { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("getByID")] public static extern WeaponObject GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @remoteId);
        [Name("getByScriptID")] public static extern WeaponObject GetByScriptID(double @scriptID);
        [Name("activatePhysics")] public extern void ActivatePhysics();
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachTo(object @entity, double @bone, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachTo(object @entity, double @bone);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachTo(object @entity);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5}, {6})")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision, bool @fixedRot);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4}, {5})")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning, bool @collision);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}), {4})")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation, bool @useSoftPinning);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}), Program.RuntimeApi.csPlain({3}))")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset, object @rotation);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1}, Program.RuntimeApi.csPlain({2}))")] public extern dynamic AttachToEntity(object @entity, double @bone, object @offset);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}), {1})")] public extern dynamic AttachToEntity(object @entity, double @bone);
        [Template("{this}.attachToEntity(Program.RuntimeApi.csPlain({0}))")] public extern dynamic AttachToEntity(object @entity);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern dynamic Detach(bool @dynamic);
        [Name("detach")] public extern dynamic Detach();
        [Name("exists")] public extern bool Exists();
        [Name("existsAsync")] public extern dynamic ExistsAsync();
        [Name("freezePosition")] public extern dynamic FreezePosition(bool @frozen);
        [Template("{this}.getComponentTintIndex(Program.RuntimeApi.csPlain({0}))")] public extern double GetComponentTintIndex(object @componentType);
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getMetaDataKeys")] public extern string[] GetMetaDataKeys();
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSpeedAsync")] public extern dynamic GetSpeedAsync();
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("getStreamSyncedMetaData")] public extern dynamic GetStreamSyncedMetaData(string @key);
        [Name("getStreamSyncedMetaDataKeys")] public extern string[] GetStreamSyncedMetaDataKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getSyncedMetaData")] public extern dynamic GetSyncedMetaData(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getSyncInfo")] public extern dynamic GetSyncInfo();
        [Name("getVariable")] public extern dynamic GetVariable(string @key);
        [Template("{this}.giveComponent(Program.RuntimeApi.csPlain({0}))")] public extern void GiveComponent(object @componentType);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("hasStreamSyncedMetaData")] public extern bool HasStreamSyncedMetaData(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasSyncedMetaData")] public extern bool HasSyncedMetaData(string @key);
        [Name("hasVariable")] public extern bool HasVariable(string @key);
        [Name("isDeadAsync")] public extern dynamic IsDeadAsync();
        [Name("placeOnGroundProperly")] public extern void PlaceOnGroundProperly();
        [Template("{this}.removeComponent(Program.RuntimeApi.csPlain({0}))")] public extern void RemoveComponent(object @componentType);
        [Name("resetAlpha")] public extern void ResetAlpha();
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha, bool @skin);
        [Name("setAlpha")] public extern dynamic SetAlpha(double @alpha);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled, bool @keepPhysics);
        [Name("setCollision")] public extern dynamic SetCollision(bool @enabled);
        [Template("{this}.setComponentTintIndex(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SetComponentTintIndex(object @componentType, double @tintIndex);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setPos")] public extern dynamic SetPos(double @x, double @y, double @z);
        [Name("setRot")] public extern dynamic SetRot(double @x, double @y, double @z);
        [Name("setVisible")] public extern dynamic SetVisible(bool @visible);
        [Name("toggleCollision")] public extern void ToggleCollision(bool @toggle, bool @keepPhysics);
        [Name("toggleCollision")] public extern void ToggleCollision(bool @toggle);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn(double @timeout);
        [Name("waitForSpawn")] public extern dynamic WaitForSpawn();
    }

    [External, Name("Program.RuntimeApi.WebSocketClient")]
    public class WebSocketClient
    {
        [Template("{0}")] public static extern implicit operator BaseObject(WebSocketClient value);
        public extern WebSocketClient(string @url);
        [Name("all")] public static extern WebSocketClient[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("autoReconnect")] public extern bool AutoReconnect { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("perMessageDeflate")] public extern bool PerMessageDeflate { get; set; }
        [Name("pingInterval")] public extern double PingInterval { get; set; }
        [Name("readyState")] public extern double ReadyState { get; }
        [Name("url")] public extern string Url { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern WebSocketClient GetByID(double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @remoteId);
        [Name("addSubProtocol")] public extern void AddSubProtocol(string @protocol);
        [Name("destroy")] public extern void Destroy();
        [Template("{this}.getEventListeners(Program.RuntimeApi.csPlain({0}))")] public extern dynamic[] GetEventListeners(object @eventName);
        [Name("getEventListeners")] public extern dynamic[] GetEventListeners();
        [Name("getSubProtocols")] public extern string[] GetSubProtocols();
        [Template("{this}.off({0}, Program.RuntimeApi.csPlain({1}))")] public extern void Off(string @eventName, object @callback);
        [Name("off")] public extern void Off(string @eventName);
        [Template("{this}.on({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle On(string @eventName, object @callback);
        [Template("{this}.once({0}, Program.RuntimeApi.csPlain({1}))")] public extern VarionEventHandle Once(string @eventName, object @callback);
        [Template("{this}.send(Program.RuntimeApi.csPlain({0}))")] public extern bool Send(object @message);
        [Name("setExtraHeader")] public extern void SetExtraHeader(string @header, string @value);
        [Name("start")] public extern void Start();
        [Name("stop")] public extern void Stop();
    }

    [External, Name("Program.RuntimeApi.WebView")]
    public class WebView
    {
        [Template("{0}")] public static extern implicit operator BaseObject(WebView value);
        public extern WebView(string @url, bool @isOverlay, object @pos, object @size);
        public extern WebView(string @url, bool @isOverlay, object @pos);
        public extern WebView(string @url, bool @isOverlay);
        public extern WebView(string @url);
        public extern WebView(string @url, object @pos, object @size);
        public extern WebView(string @url, object @pos);
        public extern WebView(string @url, double @modelHash, string @targetTexture);
        [Name("all")] public static extern WebView[] All { get; }
        [Name("count")] public static extern double Count { get; }
        [Name("gpuAccelerationActive")] public static extern bool GpuAccelerationActive { get; }
        [Name("isGpuAccelerationActive")] public static extern bool IsGpuAccelerationActive { get; }
        public delegate void EmitCall(string @eventName, params object[] @args);
        public extern EmitCall Emit { [Template("Program.RuntimeApi.csSend({this}, 'emit')")] get; }
        public delegate void EmitRawCall(string @eventName, params object[] @args);
        public extern EmitRawCall EmitRaw { [Template("Program.RuntimeApi.csSend({this}, 'emitRaw')")] get; }
        [Name("focused")] public extern bool Focused { get; set; }
        [Name("id")] public extern double Id { get; }
        [Name("isFocused")] public extern bool IsFocused { get; }
        [Name("isLoaded")] public extern bool IsLoaded { get; }
        [Name("isLoading")] public extern bool IsLoading { get; }
        [Name("isOverlay")] public extern bool IsOverlay { get; }
        [Name("isReady")] public extern bool IsReady { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("isVisible")] public extern bool IsVisible { get; set; }
        [Name("opacity")] public extern double Opacity { get; set; }
        [Name("pointer")] public extern dynamic Pointer { get; }
        [Name("pos")] public extern Vector2 Pos { get; set; }
        [Name("size")] public extern Vector2 Size { get; set; }
        [Name("textureDict")] public extern string TextureDict { get; }
        [Name("textureName")] public extern string TextureName { get; }
        [Name("type")] public extern double Type { get; }
        [Name("unfocusedUrl")] public extern string UnfocusedUrl { get; set; }
        [Name("url")] public extern string Url { get; set; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("visible")] public extern bool Visible { get; set; }
        [Name("world")] public extern dynamic World { get; [Template("{this}.world = Program.RuntimeApi.csPlain({0})")] set; }
        [Name("worldOnScreen")] public extern bool WorldOnScreen { get; }
        [Name("z")] public extern double Z { get; set; }
        [Template("Program.RuntimeApi.WebView.create(Program.RuntimeApi.csPlain({0}))")] public static extern WebView Create(object @options);
        [Name("getByID")] public static extern WebView GetByID(double @id);
        [Name("addOutput")] public extern void AddOutput(AudioOutput @output);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}), Program.RuntimeApi.csPlain({2}))")] public extern void AttachTo(object @target, object @offset, object @options);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}), Program.RuntimeApi.csPlain({1}))")] public extern void AttachTo(object @target, object @offset);
        [Template("{this}.attachTo(Program.RuntimeApi.csPlain({0}))")] public extern void AttachTo(object @target);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("destroy")] public extern void Destroy();
        [Name("detach")] public extern void Detach();
        [Name("execJS")] public extern void ExecJS(string @code);
        [Name("focus")] public extern void Focus();
        [Name("getEventListeners")] public extern Delegate[] GetEventListeners(string @eventName);
        [Name("getEventListeners")] public extern dynamic GetEventListeners();
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Name("getOutputs")] public extern AudioOutput[] GetOutputs();
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("off")] public extern void Off(string @eventName, Delegate @handler);
        [Name("on")] public extern VarionEventHandle On(string @eventName, Delegate @handler);
        [Name("once")] public extern VarionEventHandle Once(string @eventName, Delegate @handler);
        [Name("openDevTools")] public extern void OpenDevTools();
        [Name("reload")] public extern void Reload(bool @ignoreCache);
        [Name("reload")] public extern void Reload();
        [Name("removeOutput")] public extern void RemoveOutput(AudioOutput @output);
        [Template("{this}.sendKey(Program.RuntimeApi.csPlain({0}), {1})")] public extern void SendKey(object @key, bool @down);
        [Template("{this}.sendKey(Program.RuntimeApi.csPlain({0}))")] public extern void SendKey(object @key);
        [Template("{this}.setCookie(Program.RuntimeApi.csPlain({0}))")] public extern void SetCookie(object @cookie);
        [Name("setExtraHeader")] public extern void SetExtraHeader(string @name, string @value);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("setZoomLevel")] public extern void SetZoomLevel(double @level);
        [Name("unfocus")] public extern void Unfocus();
    }

    [External, Name("Program.RuntimeApi.Worker")]
    public class Worker
    {
        public extern Worker(string @filePath);
        [Name("maxWorkers")] public static extern double MaxWorkers { get; }
        public delegate void EmitCall(string @eventName, params object[] @args);
        public extern EmitCall Emit { [Template("Program.RuntimeApi.csSend({this}, 'emit')")] get; }
        [Name("filePath")] public extern string FilePath { get; }
        [Name("isPaused")] public extern bool IsPaused { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Template("Program.RuntimeApi.Worker.addSharedArrayBuffer(Program.RuntimeApi.csPlain({0}))")] public static extern double AddSharedArrayBuffer(object @buffer);
        [Name("getSharedArrayBuffer")] public static extern dynamic GetSharedArrayBuffer(double @id);
        [Name("removeSharedArrayBuffer")] public static extern void RemoveSharedArrayBuffer(double @id);
        [Name("destroy")] public extern void Destroy();
        [Name("off")] public extern void Off(string @eventName, Delegate @handler);
        [Name("off")] public extern void Off(string @eventName);
        [Name("on")] public extern void On(string @eventName, Delegate @handler);
        [Name("once")] public extern void Once(string @eventName, Delegate @handler);
        [Name("pause")] public extern void Pause();
        [Name("resume")] public extern void Resume();
        [Name("start")] public extern void Start();
    }

    [External, Name("Program.RuntimeApi.WorldObject")]
    public class WorldObject
    {
        private extern WorldObject();
        [Template("{0}")] public static extern implicit operator BaseObject(WorldObject value);
        [Name("dimension")] public extern double Dimension { get; }
        [Name("id")] public extern double Id { get; }
        [Name("isRemote")] public extern bool IsRemote { get; }
        [Name("pos")] public extern Vector3 Pos { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("remoteID")] public extern double RemoteID { get; }
        [Name("type")] public extern double Type { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("getByID")] public static extern dynamic GetByID(double @type, double @id);
        [Name("getByRemoteID")] public static extern dynamic GetByRemoteID(double @type, double @remoteId);
        [Name("destroy")] public extern dynamic Destroy();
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
        [Template("{0}")] public static extern explicit operator Vehicle(VehicleRef value);
        [Name("isNative")] public extern bool IsNative { get; }
        [Name("id")] public extern double Id { get; }
        [Name("remoteId")] public extern double RemoteId { get; }
        [Name("type")] public extern double Type { get; }
        [Name("model")] public extern double Model { get; }
        [Name("scriptID")] public extern double ScriptID { get; }
        [Name("valid")] public extern bool Valid { get; }
        [Name("isStreamedIn")] public extern bool IsStreamedIn { get; }
        [Name("isSpawned")] public extern bool IsSpawned { get; }
        [Name("dimension")] public extern double Dimension { get; }
        [Name("pos")] public extern dynamic Pos { get; }
        [Name("rot")] public extern dynamic Rot { get; }
        [Name("getMeta")] public extern dynamic GetMeta(string @key);
        [Template("{this}.setMeta({0}, Program.RuntimeApi.csPlain({1}))")] public extern void SetMeta(string @key, object @value);
        [Template("{this}.setMeta(Program.RuntimeApi.csPlain({0}))")] public extern void SetMeta(object @values);
        [Name("deleteMeta")] public extern void DeleteMeta(string @key);
        [Name("hasMeta")] public extern bool HasMeta(string @key);
        [Name("getMetaKeys")] public extern string[] GetMetaKeys();
        [Name("getSyncedMeta")] public extern dynamic GetSyncedMeta(string @key);
        [Name("getStreamSyncedMeta")] public extern dynamic GetStreamSyncedMeta(string @key);
        [Name("hasSyncedMeta")] public extern bool HasSyncedMeta(string @key);
        [Name("hasStreamSyncedMeta")] public extern bool HasStreamSyncedMeta(string @key);
        [Name("getSyncedMetaKeys")] public extern string[] GetSyncedMetaKeys();
        [Name("getStreamSyncedMetaKeys")] public extern string[] GetStreamSyncedMetaKeys();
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
        [Template("Program.RuntimeApi.on('baseObjectCreate', {0})")] public static extern VarionEventHandle OnBaseObjectCreate(Action<BaseObject> handler);
        [Template("Program.RuntimeApi.once('baseObjectCreate', {0})")] public static extern VarionEventHandle OnceBaseObjectCreate(Action<BaseObject> handler);
        [Template("Program.RuntimeApi.off('baseObjectCreate', {0})")] public static extern void OffBaseObjectCreate(Action<BaseObject> handler);
        [Template("Program.RuntimeApi.on('baseObjectRemove', {0})")] public static extern VarionEventHandle OnBaseObjectRemove(Action<BaseObject> handler);
        [Template("Program.RuntimeApi.once('baseObjectRemove', {0})")] public static extern VarionEventHandle OnceBaseObjectRemove(Action<BaseObject> handler);
        [Template("Program.RuntimeApi.off('baseObjectRemove', {0})")] public static extern void OffBaseObjectRemove(Action<BaseObject> handler);
        [Template("Program.RuntimeApi.on('changedVehicleSeat', {0})")] public static extern VarionEventHandle OnChangedVehicleSeat(Action<Vehicle, double, double> handler);
        [Template("Program.RuntimeApi.once('changedVehicleSeat', {0})")] public static extern VarionEventHandle OnceChangedVehicleSeat(Action<Vehicle, double, double> handler);
        [Template("Program.RuntimeApi.off('changedVehicleSeat', {0})")] public static extern void OffChangedVehicleSeat(Action<Vehicle, double, double> handler);
        [Template("Program.RuntimeApi.on('connectionComplete', {0})")] public static extern VarionEventHandle OnConnectionComplete(Action<bool> handler);
        [Template("Program.RuntimeApi.once('connectionComplete', {0})")] public static extern VarionEventHandle OnceConnectionComplete(Action<bool> handler);
        [Template("Program.RuntimeApi.off('connectionComplete', {0})")] public static extern void OffConnectionComplete(Action<bool> handler);
        [Template("Program.RuntimeApi.on('connectionQueue', {0})")] public static extern VarionEventHandle OnConnectionQueue(Action<double, double> handler);
        [Template("Program.RuntimeApi.once('connectionQueue', {0})")] public static extern VarionEventHandle OnceConnectionQueue(Action<double, double> handler);
        [Template("Program.RuntimeApi.off('connectionQueue', {0})")] public static extern void OffConnectionQueue(Action<double, double> handler);
        [Template("Program.RuntimeApi.on('connectionState', {0})")] public static extern VarionEventHandle OnConnectionState(Action<string, string> handler);
        [Template("Program.RuntimeApi.once('connectionState', {0})")] public static extern VarionEventHandle OnceConnectionState(Action<string, string> handler);
        [Template("Program.RuntimeApi.off('connectionState', {0})")] public static extern void OffConnectionState(Action<string, string> handler);
        [Template("Program.RuntimeApi.on('consoleCommand', Program.RuntimeApi.csRest({0}, 1))")] public static extern VarionEventHandle OnConsoleCommand(Action<string, string[]> handler);
        [Template("Program.RuntimeApi.once('consoleCommand', Program.RuntimeApi.csRest({0}, 1))")] public static extern VarionEventHandle OnceConsoleCommand(Action<string, string[]> handler);
        [Template("Program.RuntimeApi.off('consoleCommand', Program.RuntimeApi.csRest({0}, 1))")] public static extern void OffConsoleCommand(Action<string, string[]> handler);
        [Template("Program.RuntimeApi.on('disconnect', {0})")] public static extern VarionEventHandle OnDisconnect(Action handler);
        [Template("Program.RuntimeApi.once('disconnect', {0})")] public static extern VarionEventHandle OnceDisconnect(Action handler);
        [Template("Program.RuntimeApi.off('disconnect', {0})")] public static extern void OffDisconnect(Action handler);
        [Template("Program.RuntimeApi.on('discordActivityCleared', {0})")] public static extern VarionEventHandle OnDiscordActivityCleared(Action handler);
        [Template("Program.RuntimeApi.once('discordActivityCleared', {0})")] public static extern VarionEventHandle OnceDiscordActivityCleared(Action handler);
        [Template("Program.RuntimeApi.off('discordActivityCleared', {0})")] public static extern void OffDiscordActivityCleared(Action handler);
        [Template("Program.RuntimeApi.on('discordActivityUpdate', {0})")] public static extern VarionEventHandle OnDiscordActivityUpdate(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('discordActivityUpdate', {0})")] public static extern VarionEventHandle OnceDiscordActivityUpdate(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('discordActivityUpdate', {0})")] public static extern void OffDiscordActivityUpdate(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('discordDisconnect', {0})")] public static extern VarionEventHandle OnDiscordDisconnect(Action handler);
        [Template("Program.RuntimeApi.once('discordDisconnect', {0})")] public static extern VarionEventHandle OnceDiscordDisconnect(Action handler);
        [Template("Program.RuntimeApi.off('discordDisconnect', {0})")] public static extern void OffDiscordDisconnect(Action handler);
        [Template("Program.RuntimeApi.on('discordReady', {0})")] public static extern VarionEventHandle OnDiscordReady(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('discordReady', {0})")] public static extern VarionEventHandle OnceDiscordReady(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('discordReady', {0})")] public static extern void OffDiscordReady(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('discordUserChange', {0})")] public static extern VarionEventHandle OnDiscordUserChange(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('discordUserChange', {0})")] public static extern VarionEventHandle OnceDiscordUserChange(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('discordUserChange', {0})")] public static extern void OffDiscordUserChange(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('enteredVehicle', {0})")] public static extern VarionEventHandle OnEnteredVehicle(Action<Vehicle, double> handler);
        [Template("Program.RuntimeApi.once('enteredVehicle', {0})")] public static extern VarionEventHandle OnceEnteredVehicle(Action<Vehicle, double> handler);
        [Template("Program.RuntimeApi.off('enteredVehicle', {0})")] public static extern void OffEnteredVehicle(Action<Vehicle, double> handler);
        [Template("Program.RuntimeApi.on('entityEnterColshape', {0})")] public static extern VarionEventHandle OnEntityEnterColshape(Action<dynamic, Entity> handler);
        [Template("Program.RuntimeApi.once('entityEnterColshape', {0})")] public static extern VarionEventHandle OnceEntityEnterColshape(Action<dynamic, Entity> handler);
        [Template("Program.RuntimeApi.off('entityEnterColshape', {0})")] public static extern void OffEntityEnterColshape(Action<dynamic, Entity> handler);
        [Template("Program.RuntimeApi.on('entityHitEntity', {0})")] public static extern VarionEventHandle OnEntityHitEntity(Action<Player, Entity, double> handler);
        [Template("Program.RuntimeApi.once('entityHitEntity', {0})")] public static extern VarionEventHandle OnceEntityHitEntity(Action<Player, Entity, double> handler);
        [Template("Program.RuntimeApi.off('entityHitEntity', {0})")] public static extern void OffEntityHitEntity(Action<Player, Entity, double> handler);
        [Template("Program.RuntimeApi.on('entityLeaveColshape', {0})")] public static extern VarionEventHandle OnEntityLeaveColshape(Action<dynamic, Entity> handler);
        [Template("Program.RuntimeApi.once('entityLeaveColshape', {0})")] public static extern VarionEventHandle OnceEntityLeaveColshape(Action<dynamic, Entity> handler);
        [Template("Program.RuntimeApi.off('entityLeaveColshape', {0})")] public static extern void OffEntityLeaveColshape(Action<dynamic, Entity> handler);
        [Template("Program.RuntimeApi.on('entityStreamIn', {0})")] public static extern VarionEventHandle OnEntityStreamIn(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('entityStreamIn', {0})")] public static extern VarionEventHandle OnceEntityStreamIn(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('entityStreamIn', {0})")] public static extern void OffEntityStreamIn(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('entityStreamOut', {0})")] public static extern VarionEventHandle OnEntityStreamOut(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('entityStreamOut', {0})")] public static extern VarionEventHandle OnceEntityStreamOut(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('entityStreamOut', {0})")] public static extern void OffEntityStreamOut(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('everyTick', {0})")] public static extern VarionEventHandle OnEveryTick(Action handler);
        [Template("Program.RuntimeApi.once('everyTick', {0})")] public static extern VarionEventHandle OnceEveryTick(Action handler);
        [Template("Program.RuntimeApi.off('everyTick', {0})")] public static extern void OffEveryTick(Action handler);
        [Template("Program.RuntimeApi.on('gameEntityCreate', {0})")] public static extern VarionEventHandle OnGameEntityCreate(Action<Entity> handler);
        [Template("Program.RuntimeApi.once('gameEntityCreate', {0})")] public static extern VarionEventHandle OnceGameEntityCreate(Action<Entity> handler);
        [Template("Program.RuntimeApi.off('gameEntityCreate', {0})")] public static extern void OffGameEntityCreate(Action<Entity> handler);
        [Template("Program.RuntimeApi.on('gameEntityDestroy', {0})")] public static extern VarionEventHandle OnGameEntityDestroy(Action<Entity> handler);
        [Template("Program.RuntimeApi.once('gameEntityDestroy', {0})")] public static extern VarionEventHandle OnceGameEntityDestroy(Action<Entity> handler);
        [Template("Program.RuntimeApi.off('gameEntityDestroy', {0})")] public static extern void OffGameEntityDestroy(Action<Entity> handler);
        [Template("Program.RuntimeApi.on('gamepadButtonDown', {0})")] public static extern VarionEventHandle OnGamepadButtonDown(Action<double, double> handler);
        [Template("Program.RuntimeApi.once('gamepadButtonDown', {0})")] public static extern VarionEventHandle OnceGamepadButtonDown(Action<double, double> handler);
        [Template("Program.RuntimeApi.off('gamepadButtonDown', {0})")] public static extern void OffGamepadButtonDown(Action<double, double> handler);
        [Template("Program.RuntimeApi.on('gamepadButtonUp', {0})")] public static extern VarionEventHandle OnGamepadButtonUp(Action<double, double> handler);
        [Template("Program.RuntimeApi.once('gamepadButtonUp', {0})")] public static extern VarionEventHandle OnceGamepadButtonUp(Action<double, double> handler);
        [Template("Program.RuntimeApi.off('gamepadButtonUp', {0})")] public static extern void OffGamepadButtonUp(Action<double, double> handler);
        [Template("Program.RuntimeApi.on('gamepadConnected', {0})")] public static extern VarionEventHandle OnGamepadConnected(Action<double, dynamic> handler);
        [Template("Program.RuntimeApi.once('gamepadConnected', {0})")] public static extern VarionEventHandle OnceGamepadConnected(Action<double, dynamic> handler);
        [Template("Program.RuntimeApi.off('gamepadConnected', {0})")] public static extern void OffGamepadConnected(Action<double, dynamic> handler);
        [Template("Program.RuntimeApi.on('gamepadDisconnected', {0})")] public static extern VarionEventHandle OnGamepadDisconnected(Action<double, dynamic> handler);
        [Template("Program.RuntimeApi.once('gamepadDisconnected', {0})")] public static extern VarionEventHandle OnceGamepadDisconnected(Action<double, dynamic> handler);
        [Template("Program.RuntimeApi.off('gamepadDisconnected', {0})")] public static extern void OffGamepadDisconnected(Action<double, dynamic> handler);
        [Template("Program.RuntimeApi.on('globalMetaChange', {0})")] public static extern VarionEventHandle OnGlobalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('globalMetaChange', {0})")] public static extern VarionEventHandle OnceGlobalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('globalMetaChange', {0})")] public static extern void OffGlobalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('globalSyncedMetaChange', {0})")] public static extern VarionEventHandle OnGlobalSyncedMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('globalSyncedMetaChange', {0})")] public static extern VarionEventHandle OnceGlobalSyncedMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('globalSyncedMetaChange', {0})")] public static extern void OffGlobalSyncedMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('headshotBase64', {0})")] public static extern VarionEventHandle OnHeadshotBase64(Action<string> handler);
        [Template("Program.RuntimeApi.once('headshotBase64', {0})")] public static extern VarionEventHandle OnceHeadshotBase64(Action<string> handler);
        [Template("Program.RuntimeApi.off('headshotBase64', {0})")] public static extern void OffHeadshotBase64(Action<string> handler);
        [Template("Program.RuntimeApi.on('incomingDamage', {0})")] public static extern VarionEventHandle OnIncomingDamage(Action<Player, double, double, double> handler);
        [Template("Program.RuntimeApi.once('incomingDamage', {0})")] public static extern VarionEventHandle OnceIncomingDamage(Action<Player, double, double, double> handler);
        [Template("Program.RuntimeApi.off('incomingDamage', {0})")] public static extern void OffIncomingDamage(Action<Player, double, double, double> handler);
        [Template("Program.RuntimeApi.on('keydown', {0})")] public static extern VarionEventHandle OnKeydown(Action<double> handler);
        [Template("Program.RuntimeApi.once('keydown', {0})")] public static extern VarionEventHandle OnceKeydown(Action<double> handler);
        [Template("Program.RuntimeApi.off('keydown', {0})")] public static extern void OffKeydown(Action<double> handler);
        [Template("Program.RuntimeApi.on('keyup', {0})")] public static extern VarionEventHandle OnKeyup(Action<double> handler);
        [Template("Program.RuntimeApi.once('keyup', {0})")] public static extern VarionEventHandle OnceKeyup(Action<double> handler);
        [Template("Program.RuntimeApi.off('keyup', {0})")] public static extern void OffKeyup(Action<double> handler);
        [Template("Program.RuntimeApi.on('leftVehicle', {0})")] public static extern VarionEventHandle OnLeftVehicle(Action<Vehicle, double> handler);
        [Template("Program.RuntimeApi.once('leftVehicle', {0})")] public static extern VarionEventHandle OnceLeftVehicle(Action<Vehicle, double> handler);
        [Template("Program.RuntimeApi.off('leftVehicle', {0})")] public static extern void OffLeftVehicle(Action<Vehicle, double> handler);
        [Template("Program.RuntimeApi.on('localeChange', {0})")] public static extern VarionEventHandle OnLocaleChange(Action<string> handler);
        [Template("Program.RuntimeApi.once('localeChange', {0})")] public static extern VarionEventHandle OnceLocaleChange(Action<string> handler);
        [Template("Program.RuntimeApi.off('localeChange', {0})")] public static extern void OffLocaleChange(Action<string> handler);
        [Template("Program.RuntimeApi.on('localEntityFailed', {0})")] public static extern VarionEventHandle OnLocalEntityFailed(Action<Entity, string> handler);
        [Template("Program.RuntimeApi.once('localEntityFailed', {0})")] public static extern VarionEventHandle OnceLocalEntityFailed(Action<Entity, string> handler);
        [Template("Program.RuntimeApi.off('localEntityFailed', {0})")] public static extern void OffLocalEntityFailed(Action<Entity, string> handler);
        [Template("Program.RuntimeApi.on('localMetaChange', {0})")] public static extern VarionEventHandle OnLocalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('localMetaChange', {0})")] public static extern VarionEventHandle OnceLocalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('localMetaChange', {0})")] public static extern void OffLocalMetaChange(Action<string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('localStorageError', {0})")] public static extern VarionEventHandle OnLocalStorageError(Action<string, string> handler);
        [Template("Program.RuntimeApi.once('localStorageError', {0})")] public static extern VarionEventHandle OnceLocalStorageError(Action<string, string> handler);
        [Template("Program.RuntimeApi.off('localStorageError', {0})")] public static extern void OffLocalStorageError(Action<string, string> handler);
        [Template("Program.RuntimeApi.on('metaChange', {0})")] public static extern VarionEventHandle OnMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('metaChange', {0})")] public static extern VarionEventHandle OnceMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('metaChange', {0})")] public static extern void OffMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('netOwnerChange', {0})")] public static extern VarionEventHandle OnNetOwnerChange(Action<Entity, Player, Player> handler);
        [Template("Program.RuntimeApi.once('netOwnerChange', {0})")] public static extern VarionEventHandle OnceNetOwnerChange(Action<Entity, Player, Player> handler);
        [Template("Program.RuntimeApi.off('netOwnerChange', {0})")] public static extern void OffNetOwnerChange(Action<Entity, Player, Player> handler);
        [Template("Program.RuntimeApi.on('playerAnimationChange', {0})")] public static extern VarionEventHandle OnPlayerAnimationChange(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.once('playerAnimationChange', {0})")] public static extern VarionEventHandle OncePlayerAnimationChange(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.off('playerAnimationChange', {0})")] public static extern void OffPlayerAnimationChange(Action<Player, double, double, double, double> handler);
        [Template("Program.RuntimeApi.on('playerBulletHit', {0})")] public static extern VarionEventHandle OnPlayerBulletHit(Action<double, Entity, Vector3> handler);
        [Template("Program.RuntimeApi.once('playerBulletHit', {0})")] public static extern VarionEventHandle OncePlayerBulletHit(Action<double, Entity, Vector3> handler);
        [Template("Program.RuntimeApi.off('playerBulletHit', {0})")] public static extern void OffPlayerBulletHit(Action<double, Entity, Vector3> handler);
        [Template("Program.RuntimeApi.on('playerDeath', {0})")] public static extern VarionEventHandle OnPlayerDeath(Action<Player, Player, double> handler);
        [Template("Program.RuntimeApi.once('playerDeath', {0})")] public static extern VarionEventHandle OncePlayerDeath(Action<Player, Player, double> handler);
        [Template("Program.RuntimeApi.off('playerDeath', {0})")] public static extern void OffPlayerDeath(Action<Player, Player, double> handler);
        [Template("Program.RuntimeApi.on('playerDimensionChange', {0})")] public static extern VarionEventHandle OnPlayerDimensionChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('playerDimensionChange', {0})")] public static extern VarionEventHandle OncePlayerDimensionChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('playerDimensionChange', {0})")] public static extern void OffPlayerDimensionChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('playerEnterCheckpoint', {0})")] public static extern VarionEventHandle OnPlayerEnterCheckpoint(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('playerEnterCheckpoint', {0})")] public static extern VarionEventHandle OncePlayerEnterCheckpoint(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('playerEnterCheckpoint', {0})")] public static extern void OffPlayerEnterCheckpoint(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('playerEnterColShape', {0})")] public static extern VarionEventHandle OnPlayerEnterColShape(Action<Colshape> handler);
        [Template("Program.RuntimeApi.once('playerEnterColShape', {0})")] public static extern VarionEventHandle OncePlayerEnterColShape(Action<Colshape> handler);
        [Template("Program.RuntimeApi.off('playerEnterColShape', {0})")] public static extern void OffPlayerEnterColShape(Action<Colshape> handler);
        [Template("Program.RuntimeApi.on('playerExitCheckpoint', {0})")] public static extern VarionEventHandle OnPlayerExitCheckpoint(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('playerExitCheckpoint', {0})")] public static extern VarionEventHandle OncePlayerExitCheckpoint(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('playerExitCheckpoint', {0})")] public static extern void OffPlayerExitCheckpoint(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('playerExitColShape', {0})")] public static extern VarionEventHandle OnPlayerExitColShape(Action<Colshape> handler);
        [Template("Program.RuntimeApi.once('playerExitColShape', {0})")] public static extern VarionEventHandle OncePlayerExitColShape(Action<Colshape> handler);
        [Template("Program.RuntimeApi.off('playerExitColShape', {0})")] public static extern void OffPlayerExitColShape(Action<Colshape> handler);
        [Template("Program.RuntimeApi.on('playerInteriorChange', {0})")] public static extern VarionEventHandle OnPlayerInteriorChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.once('playerInteriorChange', {0})")] public static extern VarionEventHandle OncePlayerInteriorChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.off('playerInteriorChange', {0})")] public static extern void OffPlayerInteriorChange(Action<Player, double, double> handler);
        [Template("Program.RuntimeApi.on('playerSpawn', {0})")] public static extern VarionEventHandle OnPlayerSpawn(Action<Player> handler);
        [Template("Program.RuntimeApi.once('playerSpawn', {0})")] public static extern VarionEventHandle OncePlayerSpawn(Action<Player> handler);
        [Template("Program.RuntimeApi.off('playerSpawn', {0})")] public static extern void OffPlayerSpawn(Action<Player> handler);
        [Template("Program.RuntimeApi.on('playerStartTalking', {0})")] public static extern VarionEventHandle OnPlayerStartTalking(Action<Player> handler);
        [Template("Program.RuntimeApi.once('playerStartTalking', {0})")] public static extern VarionEventHandle OncePlayerStartTalking(Action<Player> handler);
        [Template("Program.RuntimeApi.off('playerStartTalking', {0})")] public static extern void OffPlayerStartTalking(Action<Player> handler);
        [Template("Program.RuntimeApi.on('playerStopTalking', {0})")] public static extern VarionEventHandle OnPlayerStopTalking(Action<Player> handler);
        [Template("Program.RuntimeApi.once('playerStopTalking', {0})")] public static extern VarionEventHandle OncePlayerStopTalking(Action<Player> handler);
        [Template("Program.RuntimeApi.off('playerStopTalking', {0})")] public static extern void OffPlayerStopTalking(Action<Player> handler);
        [Template("Program.RuntimeApi.on('playerWeaponChange', {0})")] public static extern VarionEventHandle OnPlayerWeaponChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.once('playerWeaponChange', {0})")] public static extern VarionEventHandle OncePlayerWeaponChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.off('playerWeaponChange', {0})")] public static extern void OffPlayerWeaponChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.on('playerWeaponShoot', {0})")] public static extern VarionEventHandle OnPlayerWeaponShoot(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.once('playerWeaponShoot', {0})")] public static extern VarionEventHandle OncePlayerWeaponShoot(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.off('playerWeaponShoot', {0})")] public static extern void OffPlayerWeaponShoot(Action<double, double, double> handler);
        [Template("Program.RuntimeApi.on('removeEntity', {0})")] public static extern VarionEventHandle OnRemoveEntity(Action<Entity> handler);
        [Template("Program.RuntimeApi.once('removeEntity', {0})")] public static extern VarionEventHandle OnceRemoveEntity(Action<Entity> handler);
        [Template("Program.RuntimeApi.off('removeEntity', {0})")] public static extern void OffRemoveEntity(Action<Entity> handler);
        [Template("Program.RuntimeApi.on('resourceError', {0})")] public static extern VarionEventHandle OnResourceError(Action<dynamic, string, double, string> handler);
        [Template("Program.RuntimeApi.once('resourceError', {0})")] public static extern VarionEventHandle OnceResourceError(Action<dynamic, string, double, string> handler);
        [Template("Program.RuntimeApi.off('resourceError', {0})")] public static extern void OffResourceError(Action<dynamic, string, double, string> handler);
        [Template("Program.RuntimeApi.on('resourceStart', {0})")] public static extern VarionEventHandle OnResourceStart(Action<bool> handler);
        [Template("Program.RuntimeApi.once('resourceStart', {0})")] public static extern VarionEventHandle OnceResourceStart(Action<bool> handler);
        [Template("Program.RuntimeApi.off('resourceStart', {0})")] public static extern void OffResourceStart(Action<bool> handler);
        [Template("Program.RuntimeApi.on('resourceStop', {0})")] public static extern VarionEventHandle OnResourceStop(Action<string> handler);
        [Template("Program.RuntimeApi.once('resourceStop', {0})")] public static extern VarionEventHandle OnceResourceStop(Action<string> handler);
        [Template("Program.RuntimeApi.off('resourceStop', {0})")] public static extern void OffResourceStop(Action<string> handler);
        [Template("Program.RuntimeApi.on('spawned', {0})")] public static extern VarionEventHandle OnSpawned(Action handler);
        [Template("Program.RuntimeApi.once('spawned', {0})")] public static extern VarionEventHandle OnceSpawned(Action handler);
        [Template("Program.RuntimeApi.off('spawned', {0})")] public static extern void OffSpawned(Action handler);
        [Template("Program.RuntimeApi.on('startEnteringVehicle', {0})")] public static extern VarionEventHandle OnStartEnteringVehicle(Func<Vehicle, double, Player, bool> handler);
        [Template("Program.RuntimeApi.on('startEnteringVehicle', {0})")] public static extern VarionEventHandle OnStartEnteringVehicle(Action<Vehicle, double, Player> handler);
        [Template("Program.RuntimeApi.once('startEnteringVehicle', {0})")] public static extern VarionEventHandle OnceStartEnteringVehicle(Func<Vehicle, double, Player, bool> handler);
        [Template("Program.RuntimeApi.once('startEnteringVehicle', {0})")] public static extern VarionEventHandle OnceStartEnteringVehicle(Action<Vehicle, double, Player> handler);
        [Template("Program.RuntimeApi.off('startEnteringVehicle', {0})")] public static extern void OffStartEnteringVehicle(Func<Vehicle, double, Player, bool> handler);
        [Template("Program.RuntimeApi.off('startEnteringVehicle', {0})")] public static extern void OffStartEnteringVehicle(Action<Vehicle, double, Player> handler);
        [Template("Program.RuntimeApi.on('startLeavingVehicle', {0})")] public static extern VarionEventHandle OnStartLeavingVehicle(Func<Vehicle, double, Player, bool> handler);
        [Template("Program.RuntimeApi.on('startLeavingVehicle', {0})")] public static extern VarionEventHandle OnStartLeavingVehicle(Action<Vehicle, double, Player> handler);
        [Template("Program.RuntimeApi.once('startLeavingVehicle', {0})")] public static extern VarionEventHandle OnceStartLeavingVehicle(Func<Vehicle, double, Player, bool> handler);
        [Template("Program.RuntimeApi.once('startLeavingVehicle', {0})")] public static extern VarionEventHandle OnceStartLeavingVehicle(Action<Vehicle, double, Player> handler);
        [Template("Program.RuntimeApi.off('startLeavingVehicle', {0})")] public static extern void OffStartLeavingVehicle(Func<Vehicle, double, Player, bool> handler);
        [Template("Program.RuntimeApi.off('startLeavingVehicle', {0})")] public static extern void OffStartLeavingVehicle(Action<Vehicle, double, Player> handler);
        [Template("Program.RuntimeApi.on('streamChanged', {0})")] public static extern VarionEventHandle OnStreamChanged(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('streamChanged', {0})")] public static extern VarionEventHandle OnceStreamChanged(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('streamChanged', {0})")] public static extern void OffStreamChanged(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('streamMounted', {0})")] public static extern VarionEventHandle OnStreamMounted(Action<dynamic> handler);
        [Template("Program.RuntimeApi.once('streamMounted', {0})")] public static extern VarionEventHandle OnceStreamMounted(Action<dynamic> handler);
        [Template("Program.RuntimeApi.off('streamMounted', {0})")] public static extern void OffStreamMounted(Action<dynamic> handler);
        [Template("Program.RuntimeApi.on('streamSyncedMetaChange', {0})")] public static extern VarionEventHandle OnStreamSyncedMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('streamSyncedMetaChange', {0})")] public static extern VarionEventHandle OnceStreamSyncedMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('streamSyncedMetaChange', {0})")] public static extern void OffStreamSyncedMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('syncedMetaChange', {0})")] public static extern VarionEventHandle OnSyncedMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('syncedMetaChange', {0})")] public static extern VarionEventHandle OnceSyncedMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('syncedMetaChange', {0})")] public static extern void OffSyncedMetaChange(Action<BaseObject, string, dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('taskChange', {0})")] public static extern VarionEventHandle OnTaskChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.once('taskChange', {0})")] public static extern VarionEventHandle OnceTaskChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.off('taskChange', {0})")] public static extern void OffTaskChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.on('virtualEntityPositionChange', {0})")] public static extern VarionEventHandle OnVirtualEntityPositionChange(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.once('virtualEntityPositionChange', {0})")] public static extern VarionEventHandle OnceVirtualEntityPositionChange(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.off('virtualEntityPositionChange', {0})")] public static extern void OffVirtualEntityPositionChange(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.on('virtualEntityStreamIn', {0})")] public static extern VarionEventHandle OnVirtualEntityStreamIn(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.once('virtualEntityStreamIn', {0})")] public static extern VarionEventHandle OnceVirtualEntityStreamIn(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.off('virtualEntityStreamIn', {0})")] public static extern void OffVirtualEntityStreamIn(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.on('virtualEntityStreamOut', {0})")] public static extern VarionEventHandle OnVirtualEntityStreamOut(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.once('virtualEntityStreamOut', {0})")] public static extern VarionEventHandle OnceVirtualEntityStreamOut(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.off('virtualEntityStreamOut', {0})")] public static extern void OffVirtualEntityStreamOut(Action<VirtualEntity> handler);
        [Template("Program.RuntimeApi.on('voiceChannelChange', {0})")] public static extern VarionEventHandle OnVoiceChannelChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.once('voiceChannelChange', {0})")] public static extern VarionEventHandle OnceVoiceChannelChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.off('voiceChannelChange', {0})")] public static extern void OffVoiceChannelChange(Action<double, double> handler);
        [Template("Program.RuntimeApi.on('voiceChannelCreate', {0})")] public static extern VarionEventHandle OnVoiceChannelCreate(Action<VoiceChannel> handler);
        [Template("Program.RuntimeApi.once('voiceChannelCreate', {0})")] public static extern VarionEventHandle OnceVoiceChannelCreate(Action<VoiceChannel> handler);
        [Template("Program.RuntimeApi.off('voiceChannelCreate', {0})")] public static extern void OffVoiceChannelCreate(Action<VoiceChannel> handler);
        [Template("Program.RuntimeApi.on('voiceChannelDestroy', {0})")] public static extern VarionEventHandle OnVoiceChannelDestroy(Action<double> handler);
        [Template("Program.RuntimeApi.once('voiceChannelDestroy', {0})")] public static extern VarionEventHandle OnceVoiceChannelDestroy(Action<double> handler);
        [Template("Program.RuntimeApi.off('voiceChannelDestroy', {0})")] public static extern void OffVoiceChannelDestroy(Action<double> handler);
        [Template("Program.RuntimeApi.on('voiceConnection', {0})")] public static extern VarionEventHandle OnVoiceConnection(Action<double> handler);
        [Template("Program.RuntimeApi.once('voiceConnection', {0})")] public static extern VarionEventHandle OnceVoiceConnection(Action<double> handler);
        [Template("Program.RuntimeApi.off('voiceConnection', {0})")] public static extern void OffVoiceConnection(Action<double> handler);
        [Template("Program.RuntimeApi.on('voicePushToTalk', {0})")] public static extern VarionEventHandle OnVoicePushToTalk(Action<bool> handler);
        [Template("Program.RuntimeApi.once('voicePushToTalk', {0})")] public static extern VarionEventHandle OnceVoicePushToTalk(Action<bool> handler);
        [Template("Program.RuntimeApi.off('voicePushToTalk', {0})")] public static extern void OffVoicePushToTalk(Action<bool> handler);
        [Template("Program.RuntimeApi.on('weaponDamage', {0})")] public static extern VarionEventHandle OnWeaponDamage(Func<Entity, double, double, Vector3, double, Player, double> handler);
        [Template("Program.RuntimeApi.on('weaponDamage', {0})")] public static extern VarionEventHandle OnWeaponDamage(Func<Entity, double, double, Vector3, double, Player, bool> handler);
        [Template("Program.RuntimeApi.on('weaponDamage', {0})")] public static extern VarionEventHandle OnWeaponDamage(Action<Entity, double, double, Vector3, double, Player> handler);
        [Template("Program.RuntimeApi.once('weaponDamage', {0})")] public static extern VarionEventHandle OnceWeaponDamage(Func<Entity, double, double, Vector3, double, Player, double> handler);
        [Template("Program.RuntimeApi.once('weaponDamage', {0})")] public static extern VarionEventHandle OnceWeaponDamage(Func<Entity, double, double, Vector3, double, Player, bool> handler);
        [Template("Program.RuntimeApi.once('weaponDamage', {0})")] public static extern VarionEventHandle OnceWeaponDamage(Action<Entity, double, double, Vector3, double, Player> handler);
        [Template("Program.RuntimeApi.off('weaponDamage', {0})")] public static extern void OffWeaponDamage(Func<Entity, double, double, Vector3, double, Player, double> handler);
        [Template("Program.RuntimeApi.off('weaponDamage', {0})")] public static extern void OffWeaponDamage(Func<Entity, double, double, Vector3, double, Player, bool> handler);
        [Template("Program.RuntimeApi.off('weaponDamage', {0})")] public static extern void OffWeaponDamage(Action<Entity, double, double, Vector3, double, Player> handler);
        [Template("Program.RuntimeApi.on('webViewDestroyed', {0})")] public static extern VarionEventHandle OnWebViewDestroyed(Action<double> handler);
        [Template("Program.RuntimeApi.once('webViewDestroyed', {0})")] public static extern VarionEventHandle OnceWebViewDestroyed(Action<double> handler);
        [Template("Program.RuntimeApi.off('webViewDestroyed', {0})")] public static extern void OffWebViewDestroyed(Action<double> handler);
        [Template("Program.RuntimeApi.on('windowFocusChange', {0})")] public static extern VarionEventHandle OnWindowFocusChange(Action<bool> handler);
        [Template("Program.RuntimeApi.once('windowFocusChange', {0})")] public static extern VarionEventHandle OnceWindowFocusChange(Action<bool> handler);
        [Template("Program.RuntimeApi.off('windowFocusChange', {0})")] public static extern void OffWindowFocusChange(Action<bool> handler);
        [Template("Program.RuntimeApi.on('windowResolutionChange', {0})")] public static extern VarionEventHandle OnWindowResolutionChange(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.once('windowResolutionChange', {0})")] public static extern VarionEventHandle OnceWindowResolutionChange(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.off('windowResolutionChange', {0})")] public static extern void OffWindowResolutionChange(Action<dynamic, dynamic> handler);
        [Template("Program.RuntimeApi.on('worldObjectPositionChange', {0})")] public static extern VarionEventHandle OnWorldObjectPositionChange(Action<WorldObject, dynamic> handler);
        [Template("Program.RuntimeApi.once('worldObjectPositionChange', {0})")] public static extern VarionEventHandle OnceWorldObjectPositionChange(Action<WorldObject, dynamic> handler);
        [Template("Program.RuntimeApi.off('worldObjectPositionChange', {0})")] public static extern void OffWorldObjectPositionChange(Action<WorldObject, dynamic> handler);
        [Template("Program.RuntimeApi.on('worldObjectStreamIn', {0})")] public static extern VarionEventHandle OnWorldObjectStreamIn(Action<WorldObject> handler);
        [Template("Program.RuntimeApi.once('worldObjectStreamIn', {0})")] public static extern VarionEventHandle OnceWorldObjectStreamIn(Action<WorldObject> handler);
        [Template("Program.RuntimeApi.off('worldObjectStreamIn', {0})")] public static extern void OffWorldObjectStreamIn(Action<WorldObject> handler);
        [Template("Program.RuntimeApi.on('worldObjectStreamOut', {0})")] public static extern VarionEventHandle OnWorldObjectStreamOut(Action<WorldObject> handler);
        [Template("Program.RuntimeApi.once('worldObjectStreamOut', {0})")] public static extern VarionEventHandle OnceWorldObjectStreamOut(Action<WorldObject> handler);
        [Template("Program.RuntimeApi.off('worldObjectStreamOut', {0})")] public static extern void OffWorldObjectStreamOut(Action<WorldObject> handler);
    }

}
