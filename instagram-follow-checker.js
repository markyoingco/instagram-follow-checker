// Instagram Follow Checker
// Change only the display name below, then run on instagram.com while signed in.
// IMPORTANT: This checks the currently logged-in account, not any arbitrary username.

(async () => {
  "use strict";

  const USERNAME = "user_name"; // <-- Replace user_name with your Instagram username (no @).
  const INSTAGRAM = "https://www.instagram.com";
  const PAGE_SIZE = 50;
  const DELAY_MS = 4000;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  if (window.location.origin !== INSTAGRAM) {
    alert("Open instagram.com, sign in, and run this script there.");
    return;
  }

  if (USERNAME === "user_name" || !USERNAME.trim()) {
    console.error('First update: const USERNAME = "user_name"; near the top of this script.');
    return;
  }

  const getCookie = (name) => {
    const part = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${name}=`));
    return part ? decodeURIComponent(part.slice(name.length + 1)) : null;
  };

  const userId = getCookie("ds_user_id");
  if (!userId || !/^\d+$/.test(userId)) {
    console.error("Could not detect the logged-in Instagram account. Check that you're signed in. Do not share your session cookies.");
    return;
  }

  const requestOptions = {
    method: "GET",
    credentials: "include",
    headers: {
      "X-IG-App-ID": "936619743392459",
      Accept: "application/json",
    },
  };

  async function getJSON(path) {
    const response = await fetch(`${INSTAGRAM}${path}`, requestOptions);
    if (response.status === 429) {
      throw new Error("HTTP 429: Instagram is rate limiting requests. Stop and wait for the restriction to clear.");
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error(`HTTP ${response.status}: Instagram denied access to this request.`);
    }
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Instagram may have changed or blocked this endpoint.`);
    }
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("json")) {
      throw new Error("Instagram returned a non-JSON response instead of account data.");
    }
    const data = await response.json();
    if (data?.status === "fail") {
      throw new Error(`Instagram API error: ${data.message || "unknown error"}`);
    }
    return data;
  }

  async function loadUsernames(kind) {
    const usernames = new Set();
    const visited = new Set();
    let cursor = null;

    while (true) {
      const params = new URLSearchParams({ count: String(PAGE_SIZE) });
      if (cursor) params.set("max_id", cursor);

      const data = await getJSON(
        `/api/v1/friendships/${userId}/${kind}/?${params.toString()}`
      );
      if (!Array.isArray(data.users)) {
        throw new Error(`Unexpected ${kind} response. Results could be incomplete.`);
      }
      for (const user of data.users) {
        if (typeof user.username === "string") {
          usernames.add(user.username.toLowerCase());
        }
      }
      console.log(`Loading ${kind}: ${usernames.size} usernames`);

      const next = data.next_max_id ? String(data.next_max_id) : null;
      if (!next) {
        if (data.has_more === true) {
          throw new Error(`Instagram reported more ${kind}, but did not provide another page.`);
        }
        return usernames;
      }
      if (data.users.length === 0 || visited.has(next)) {
        throw new Error(`Pagination stopped unexpectedly for ${kind}.`);
      }
      visited.add(next);
      cursor = next;
      await sleep(DELAY_MS);
    }
  }

  try {
    console.log(`Checking logged-in Instagram account (label: @${USERNAME})...`);
    const followers = await loadUsernames("followers");
    await sleep(DELAY_MS);
    const following = await loadUsernames("following");

    const PeopleNotFollowingMeBack = [...following]
      .filter((name) => !followers.has(name))
      .sort();
    const PeopleIDontFollowBack = [...followers]
      .filter((name) => !following.has(name))
      .sort();

    window.instagramFollowResults = {
      usernameLabel: USERNAME,
      followersCount: followers.size,
      followingCount: following.size,
      PeopleNotFollowingMeBack,
      PeopleIDontFollowBack,
    };

    console.log(`Complete: ${followers.size} followers / ${following.size} following`);
    console.log(`People NOT following you back (${PeopleNotFollowingMeBack.length}):`);
    console.table(PeopleNotFollowingMeBack.map((username) => ({ username })));
    console.log(`People YOU don't follow back (${PeopleIDontFollowBack.length}):`);
    console.table(PeopleIDontFollowBack.map((username) => ({ username })));
    console.log("Results also saved to window.instagramFollowResults");
    console.log("Confirm follower/following totals against your profile before relying on the lists.");
  } catch (error) {
    console.error("Scan stopped: no complete comparison is available.", error.message);
  }
})();
