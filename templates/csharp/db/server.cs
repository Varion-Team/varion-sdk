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
        // A killed player stays on the ground until the server spawns them again.
        Events.OnPlayerDeath((player, killer, weapon) => Api.SetTimeout((Action)(() =>
        {
            if (player.Valid && player.IsDead) Spawn(player);
        }), 5000));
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

    static void Spawn(Player player) =>
        player.Spawn("mp_m_freemode_01", new { x = 211, y = -816.3, z = 30.7 });

    // __ACCOUNT_KEY__
    // __ACCOUNT_CHECK__
    // __ACCOUNT_LOCAL__
    static string AccountOf(Player player)
    {
        if (player.CloudAuthResult == CloudAuthResult.Success) return player.CloudID;
        bool local = player.Ip == "::ffff:127.0.0.1" || player.Ip == "127.0.0.1" || player.Ip == "::1";
        return local ? "local:" + player.Name : null;
    }

    static async Task Welcome(Player player)
    {
        Spawn(player);
        string name = player.Name;
        string account = AccountOf(player);
        string text = "Welcome, " + name + "!";
        if (account != null)
        {
            try
            {
                int visits = await AddVisit(account);
                if (visits > 1) text = "Welcome back, " + name + "! Visit " + visits + ".";
            }
            catch (Exception error)
            {
                Api.LogError("Visits are not counted: " + error.Message);
            }
        }
        else
        {
            Api.LogWarning(name + ": __NO_ACCOUNT__");
        }
        if (player.Valid && player.IsReady) Api.EmitClient(player, "driver:welcome", text);
    }
}
