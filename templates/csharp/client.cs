using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Varion;

public static partial class Program
{
    static void Start(dynamic varion, dynamic natives)
    {
        Events.OnEnteredVehicle((vehicle, seat) =>
        {
            if (seat == 1) Api.EmitServer("driver:entered", vehicle.Id);
        });
        Api.OnServer("driver:welcome", (Action<string>)(text => Api.Log(text)));
    }
}
