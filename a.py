import requests
import os

SUB = "hyprland"
DATA = requests.get(f"https://www.reddit.com/r/{SUB}/top.json?t=year", headers={
    "User-Agent": "GalleryFetcher/1.0"
}).json()

print(DATA)

os.makedirs("hyprland_images", exist_ok=True)
downloaded = 0

while downloaded < 50:
    for post in DATA["data"]["children"]:
        url = post["data"].get("url_overridden_by_dest", "")
        is_video = post["data"].get("is_video", False)

        if is_video:
            continue
        
        if url and url.endswith((".jpg", ".png", ".webp")):
            img = requests.get(url)
            filename = url.split("/")[-1]
            with open(os.path.join("hyprland_images", filename), "wb") as f:
                f.write(img.content)
            print(f"Downloaded {filename}")
            downloaded += 1
    
    DATA = requests.get(DATA["data"]["after"] and f"https://www.reddit.com/r/{SUB}/top.json?t=year&after={DATA['data']['after']}" or "", headers={
        "User-Agent": "GalleryFetcher/1.0"
    }).json()