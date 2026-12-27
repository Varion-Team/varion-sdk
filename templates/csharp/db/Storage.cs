using System;
using System.Threading.Tasks;
using Transpose;
using Varion;

public static partial class Program
{
    [Template("require('mysql2/promise')")]
    static extern dynamic MySql();

    [Template("process.env")]
    static extern dynamic EnvironmentVariables();

    static dynamic pool;

    static dynamic Database()
    {
        if (pool != null) return pool;
        dynamic env = EnvironmentVariables();
        string port = env.DB_PORT;
        pool = MySql().createPool(new
        {
            host = env.DB_HOST ?? "127.0.0.1",
            port = string.IsNullOrEmpty(port) ? 3317 : int.Parse(port),
            user = env.DB_USER,
            password = env.DB_PASSWORD,
            database = env.DB_NAME,
            connectionLimit = 4
        });
        return pool;
    }

    static async Task OpenStorage()
    {
        try
        {
            await Database().query("SELECT 1");
            Api.Log("MariaDB connected");
        }
        catch (Exception error)
        {
            Api.LogError("MariaDB: __DB_DOWN__ (" + error.Message + ")");
        }
    }

    static async Task<int> AddVisit(string account)
    {
        dynamic db = Database();
        object[] args = { account };
        await db.execute(
            "INSERT INTO visits (account, total) VALUES (?, 1) ON DUPLICATE KEY UPDATE total = total + 1",
            args);
        dynamic result = await db.execute("SELECT total FROM visits WHERE account = ?", args);
        return result[0][0].total;
    }

    static async Task CloseStorage()
    {
        dynamic current = pool;
        pool = null;
        if (current == null) return;
        try
        {
            await current.end();
        }
        catch (Exception error)
        {
            Api.LogError("Could not close storage: " + error.Message);
        }
    }
}
