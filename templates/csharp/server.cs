using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Varion;

public static partial class Program
{
    static void Start(dynamic varion)
    {
        Events.OnPlayerReady(player =>
            player.Spawn("mp_m_freemode_01", new { x = 211, y = -816.3, z = 30.7 }));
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
}
