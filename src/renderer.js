const $ = id => document.getElementById(id);
const profileId = "default";
async function request(endpoint, method = "GET", body) {
  return window.bBrowser.request({ baseUrl: $("server").value, token: $("token").value, endpoint, method, body });
}
$("go").addEventListener("click", async () => {
  try {
    const result = await request(`/v1/profiles/${profileId}/navigate`, "POST", { url: $("url").value });
    $("status").textContent = result.title + " — " + result.url;
    await refresh();
  } catch (e) { $("status").textContent = e.message; }
});
async function refresh() {
  try {
    const image = await request(`/v1/profiles/${profileId}/screenshot`);
    $("view").src = "data:image/jpeg;base64," + image;
  } catch (e) { $("status").textContent = e.message; }
}
$("view").addEventListener("click", async event => {
  const rect = $("view").getBoundingClientRect();
  await request(`/v1/profiles/${profileId}/events`, "POST", { type: "click", x: event.clientX - rect.left, y: event.clientY - rect.top });
});
