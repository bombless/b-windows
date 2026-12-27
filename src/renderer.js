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
  try {
    const rect = $("view").getBoundingClientRect();
    const scaleX = $("view").naturalWidth / rect.width;
    const scaleY = $("view").naturalHeight / rect.height;
    await request(`/v1/profiles/${profileId}/input`, "POST", {
      type: "click", x: (event.clientX - rect.left) * scaleX, y: (event.clientY - rect.top) * scaleY
    });
    await refresh();
  } catch (e) { $("status").textContent = e.message; }
});
