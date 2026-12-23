using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Varion;

public static partial class Program
{
    static void Start(dynamic varion)
    {
        Api.On("resourceStart", (Func<dynamic>)(() => AsPromise(OpenStorage())));
        Api.On("resourceStop", (Func<dynamic>)(() => AsPromise(CloseStorage())));
        Api.On("playerReady", (Func<Player, dynamic>)(player => AsPromise(Welcome(player))));
        Events.OnPlayerEnteredVehicle((player, vehicle, seat) =>
        {
            if (seat == 1) Api.Log(player.Name + " took the wheel");
        });
        Api.OnClient("driver:entered", (Action<Player, double>)((player, vehicleId) =>
        {
            if (player.Vehicle != null && player.Vehicle.Id == vehicleId && player.Seat == 1)
                Api.EmitClient(player, "driver:welcome", "Welcome, " + player.Name);
        }));
    }

    static async Task Welcome(Player player)
    {
        player.Spawn("mp_m_freemode_01", new { x = 211, y = -816.3, z = 30.7 });
        // The demo uses names. Use a verified account ID for persistent player data.
        string name = player.Name;
        string key = string.IsNullOrEmpty(name) ? "player-" + player.Id : name;
        string text = "Welcome, " + name + "!";
        try
        {
            int visits = await AddVisit(key);
            if (visits > 1) text = "Welcome back, " + name + "! Visit " + visits + ".";
        }
        catch (Exception error)
        {
            Api.LogError("Visits are not counted: " + error.Message);
        }
        if (player.Valid && player.IsReady) Api.EmitClient(player, "driver:welcome", text);
    }
}
