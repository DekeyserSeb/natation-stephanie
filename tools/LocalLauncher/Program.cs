using System.Diagnostics;
using System.Net;
using System.Net.Sockets;
using System.Windows.Forms;

internal class Program
{
    private const int Port = 4321;

    [STAThread]
    public static void Main()
    {
        RunAsync().GetAwaiter().GetResult();
    }

    private static async Task RunAsync()
    {
        var projectDirectory = Path.GetFullPath(AppContext.BaseDirectory);
        var nodeModules = Path.Combine(projectDirectory, "node_modules");

        if (!Directory.Exists(nodeModules))
        {
            MessageBox.Show(
                "Les dépendances du site ne sont pas installées. Ouvrez un terminal dans le dossier du site et lancez « npm install », puis réessayez.",
                "Lancement local du site",
                MessageBoxButtons.OK,
                MessageBoxIcon.Warning);
            return;
        }

        if (IsPortInUse(Port))
        {
            MessageBox.Show(
                $"Le port {Port} est déjà utilisé. Fermez le serveur local déjà lancé, puis réessayez.",
                "Lancement local du site",
                MessageBoxButtons.OK,
                MessageBoxIcon.Warning);
            return;
        }

        Process.Start(new ProcessStartInfo
        {
            FileName = "cmd.exe",
            Arguments = $"/k npm run dev -- --host 127.0.0.1 --port {Port} --strictPort",
            UseShellExecute = true,
            WorkingDirectory = projectDirectory,
            WindowStyle = ProcessWindowStyle.Normal
        });

        using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(2) };
        var ready = false;
        var deadline = DateTime.UtcNow.AddSeconds(60);

        while (DateTime.UtcNow < deadline)
        {
            try
            {
                using var response = await client.GetAsync($"http://127.0.0.1:{Port}");
                if (response.StatusCode != HttpStatusCode.ServiceUnavailable)
                {
                    ready = true;
                    break;
                }
            }
            catch (HttpRequestException)
            {
            }
            catch (TaskCanceledException)
            {
            }

            await Task.Delay(500);
        }

        if (ready)
        {
            Process.Start(new ProcessStartInfo
            {
                FileName = $"http://localhost:{Port}",
                UseShellExecute = true
            });
        }
        else
        {
            MessageBox.Show(
                "Le site n'a pas démarré. Vérifiez la fenêtre du terminal : Node.js 18.20 ou plus récent doit être installé.",
                "Lancement local du site",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error);
        }
    }

    private static bool IsPortInUse(int port)
    {
        try
        {
            using var listener = new TcpListener(IPAddress.Loopback, port);
            listener.Start();
            return false;
        }
        catch (SocketException)
        {
            return true;
        }
    }
}
