# Instagram Follow Checker

Compare your **followers** and **following** to see who doesn't follow you back, directly from your desktop browser.

**Desktop / laptop only** · **No installation** · **Allow about 5 minutes** (may take longer for larger accounts)

## How to use

1. **Log in.** Open [Instagram](https://www.instagram.com) in Chrome or Edge on a computer and sign in to the account you want to check.
2. **Inspect.** Right-click anywhere on the Instagram page and select **Inspect** (usually near the bottom of the menu).
3. **Open Console.** In Developer Tools, click **Console** at the top. Find the input line marked **`>`** near the bottom.
4. **Copy the code.** Open [`instagram-follow-checker.js`](instagram-follow-checker.js), click **Raw**, then copy all of the code. Paste it into a text editor, such as Notepad, so you can change the username.
5. **Enter your username.** Near the **top of the script**, find:

   ```javascript
   const USERNAME = "user_name";
   ```

   Replace `user_name` with your Instagram username **without `@`**. Example:

   ```javascript
   const USERNAME = "markyoingco";
   ```

6. **Run it.** Copy the **entire edited script**, paste it at the Console's **`>`** prompt, and press **Enter**. Only run browser-console code after reviewing and trusting it.
7. **Wait for results.** Keep the Instagram tab open. Loading can take **around 5 minutes or longer**, depending on your follower/following counts. Results appear as two tables in the Console.

## What the results mean

- **PeopleNotFollowingMeBack:** You follow them, but they **don't follow you back**.
- **PeopleIDontFollowBack:** They follow you, but **you don't follow them back**.

**Important:** The script checks the **account currently logged in** on Instagram. `USERNAME` is only a label in the console output. Changing it does **not** switch Instagram accounts.

## Compatibility & limitations

- Uses **undocumented Instagram endpoints**, which can change or stop working without notice.
- Instagram may return errors such as **401, 403, 404, or 429**. The script stops rather than reporting partial results as complete.
- Does **not** follow or unfollow anyone, ask for your password, or send results to another website. Do not share console screenshots containing session information.
- **Not affiliated with Instagram or Meta.** Automated collection can conflict with Instagram's terms. Consider using Instagram's official **Download Your Information** export instead.
- Tested by the maintainer in **November 2026**; future compatibility is not guaranteed.

## Credits

Inspired by the original [Instagram follower/following script by Abir Taheer](https://gist.github.com/abir-taheer/0d3f1313def5eec6b78399c0fb69e4b1) and its community discussion. This version adds logged-in account detection, pagination checks, clearer output, and error handling. The original work is credited here; any redistribution of third-party code must respect its licensing and permissions.
