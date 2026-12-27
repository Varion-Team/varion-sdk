using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Varion;

public static partial class Program
{
    static void Start(dynamic varion)
    {
        Events.OnPlayerReady(Spawn);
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
}
