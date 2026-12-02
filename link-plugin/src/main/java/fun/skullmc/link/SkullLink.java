package fun.skullmc.link;

import org.bukkit.command.*;
import org.bukkit.entity.Player;
import org.bukkit.plugin.java.JavaPlugin;
import java.net.URI;
import java.net.http.*;

public class SkullLink extends JavaPlugin implements CommandExecutor {
    private final HttpClient http = HttpClient.newHttpClient();

    @Override public void onEnable() {
        saveDefaultConfig();
        getCommand("link").setExecutor(this);
    }

    @Override public boolean onCommand(CommandSender s, Command c, String l, String[] a) {
        if (!(s instanceof Player p)) return true;
        if (a.length != 1 || !a[0].matches("\\d{6}")) { p.sendMessage("§cUsage: /link <6-digit code from the website>"); return true; }
        String body = "{\"name\":\"" + p.getName() + "\",\"code\":\"" + a[0] + "\"}";
        getServer().getScheduler().runTaskAsynchronously(this, () -> {
            try {
                HttpRequest r = HttpRequest.newBuilder(URI.create(getConfig().getString("api") + "/link/confirm"))
                    .header("Content-Type", "application/json").header("x-secret", getConfig().getString("secret"))
                    .POST(HttpRequest.BodyPublishers.ofString(body)).build();
                int code = http.send(r, HttpResponse.BodyHandlers.discarding()).statusCode();
                p.sendMessage(code == 200 ? "§aAccount linked! Go back to the website." : "§cWrong or expired code.");
            } catch (Exception e) { p.sendMessage("§cCould not reach the link server."); }
        });
        return true;
    }
}
