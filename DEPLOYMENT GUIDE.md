# Leoel Holdings — Deployment Guide
### How to go live on leoelholdings.com in under an hour

No coding experience required. Follow each step in order.

---

## OVERVIEW

You will do four things:
1. Put your website files on GitHub (free, secure cloud storage for code)
2. Deploy the site to Vercel (free hosting that builds and runs your Next.js site)
3. Set up Resend (free email service so the contact form works)
4. Connect your Namecheap domain so the site lives at leoelholdings.com

**Estimated time:** 45–60 minutes

---

## PART 1 — GitHub (Upload Your Files)

GitHub stores your website's code securely in the cloud. Vercel reads from GitHub to build and host your site.

### Step 1 — Create a GitHub account

1. Go to **github.com**
2. Click **Sign up**
3. Enter your email address, create a password, and choose a username (e.g. `leoelholdings`)
4. Verify your email address when GitHub sends you a confirmation email
5. On the "What kind of work do you do?" question, select **Other** and click **Continue**
6. Choose the **Free** plan

---

### Step 2 — Download GitHub Desktop

GitHub Desktop is a simple app that lets you upload your files without using the terminal.

1. Go to **desktop.github.com**
2. Click **Download for macOS**
3. Open the downloaded file and drag **GitHub Desktop** into your Applications folder
4. Open **GitHub Desktop**
5. Click **Sign in to GitHub.com**
6. A browser window opens — click **Authorize desktop** and enter your GitHub password if asked
7. On the "Configure Git" screen, enter your name and email, then click **Finish**

---

### Step 3 — Create a new repository

A "repository" is just a folder on GitHub that holds your website files.

1. In GitHub Desktop, click **File → New Repository**
2. Fill in the fields:
   - **Name:** `leoel-holdings`
   - **Description:** `Leoel Holdings coming soon website`
   - **Local path:** Click **Choose…** and select your **Desktop** folder
   - Leave everything else as default
3. Click **Create Repository**

---

### Step 4 — Add your website files

1. Open **Finder**
2. On your Desktop you will see two folders:
   - `leoel-holdings` (the one GitHub Desktop just created — it is empty)
   - `leoel-holdings` from earlier (the one with all the website files)

   > **Note:** If both folders have the same name, GitHub Desktop's folder will contain a hidden `.git` folder inside it. The other folder contains files like `package.json`, `app/`, `components/`, etc.

3. Open the website files folder (the one with `package.json` inside it)
4. Select **all** the files and folders inside it:
   - Press **Command + A** to select everything
5. Copy them: press **Command + C**
6. Open the empty GitHub Desktop repository folder
7. Paste: press **Command + V**
8. All your website files are now inside the repository folder

---

### Step 5 — Publish to GitHub

1. Switch back to **GitHub Desktop**
2. You will see a list of all the files you just added on the left side
3. At the bottom left, in the **Summary** box, type: `Initial website upload`
4. Click the blue **Commit to main** button
5. Click **Publish repository** (top of the window)
6. Make sure **Keep this code private** is checked (recommended)
7. Click **Publish Repository**

Your files are now on GitHub. ✓

---

## PART 2 — Vercel (Host the Site)

Vercel is the company that makes Next.js. They host it for free and handle everything technical.

### Step 6 — Create a Vercel account

1. Go to **vercel.com**
2. Click **Sign Up**
3. Choose **Continue with GitHub**
4. Click **Authorize Vercel** when prompted
5. Select the **Hobby** plan (free)
6. When asked "What are you here for?", select **Personal website** and click **Continue**

---

### Step 7 — Import your project

1. On the Vercel dashboard, click **Add New → Project**
2. You will see your GitHub repositories listed
3. Find **leoel-holdings** and click **Import**
4. Vercel will automatically detect it is a Next.js project
5. Leave all settings exactly as they are — do not change anything
6. Do **not** click Deploy yet — you need to add environment variables first (see Part 3)

---

## PART 3 — Resend (Make the Contact Form Send Emails)

Resend is a free service that delivers the emails from your contact form to `hello@leoelholdings.com`.

### Step 8 — Create a Resend account

1. Go to **resend.com**
2. Click **Get Started for Free**
3. Sign up with your email address
4. Verify your email

---

### Step 9 — Get your API key

1. Once logged into Resend, click **API Keys** in the left sidebar
2. Click **Create API Key**
3. Give it a name: `Leoel Holdings`
4. Click **Add**
5. Resend shows you the key — it looks like `re_XXXXXXXXXXXXXXXX`
6. **Copy it immediately** — Resend only shows it once
7. Paste it somewhere safe (like a note on your phone or a text file on your desktop)

---

### Step 10 — Verify your sending domain in Resend

This tells Resend you own `leoelholdings.com` so emails can be sent from `noreply@leoelholdings.com`.

1. In Resend, click **Domains** in the left sidebar
2. Click **Add Domain**
3. Type `leoelholdings.com` and click **Add**
4. Resend shows you a list of DNS records to add — leave this tab open, you will need it in Part 4 (Step 16)

---

### Step 11 — Add environment variables to Vercel

Now go back to the Vercel tab where you were about to deploy.

1. Scroll down to the **Environment Variables** section
2. Add the following three variables one at a time. For each one:
   - Click **+ Add Another** (or use the fields provided)
   - Type the **Name** exactly as shown, then paste the **Value**

| Name | Value |
|---|---|
| `RESEND_API_KEY` | the key you copied in Step 9 (starts with `re_`) |
| `CONTACT_EMAIL_TO` | `hello@leoelholdings.com` |
| `RESEND_FROM_EMAIL` | `Leoel Holdings <noreply@leoelholdings.com>` |

3. After adding all three, click **Deploy**
4. Vercel will build your site — this takes about 60–90 seconds
5. When it finishes you will see a preview screenshot and a green **Congratulations** message
6. Click **Continue to Dashboard**

Your site is now live on a temporary Vercel URL (e.g. `leoel-holdings-xyz.vercel.app`). ✓

---

## PART 4 — Connect Your Domain

You will add DNS records in Namecheap so that `leoelholdings.com` points to Vercel.

### Step 12 — Add your domain in Vercel

1. On your Vercel project dashboard, click the **Settings** tab
2. Click **Domains** in the left sidebar
3. In the input box, type `leoelholdings.com` and click **Add**
4. Also add `www.leoelholdings.com` and click **Add**
5. Vercel will show you the DNS records you need to add — leave this tab open

---

### Step 13 — Log in to Namecheap

1. Go to **namecheap.com** and log in
2. Click **Domain List** in the left sidebar
3. Find `leoelholdings.com` and click **Manage**
4. Click the **Advanced DNS** tab

---

### Step 14 — Remove existing A records (if any)

Before adding new records, remove any existing A records that point to other hosts.

1. Look through the records listed under **Host Records**
2. If you see any records with **Type = A Record** and **Host = @**, click the red trash icon to delete them
3. If you see any records with **Type = CNAME Record** and **Host = www**, delete those too
4. If you are running a website here currently, take a screenshot of the existing records first so you have a backup

---

### Step 15 — Add Vercel DNS records in Namecheap

Go back to Vercel where it showed you the DNS records for your domain.

Vercel will show you two records to add. Add them in Namecheap like this:

**Record 1 — Root domain (`leoelholdings.com`)**

Click **Add New Record** in Namecheap and fill in:
- **Type:** A Record
- **Host:** @
- **Value:** `76.76.21.21`  *(this is Vercel's IP address)*
- **TTL:** Automatic

Click the green tick to save.

**Record 2 — www subdomain**

Click **Add New Record** again:
- **Type:** CNAME Record
- **Host:** www
- **Value:** `cname.vercel-dns.com`
- **TTL:** Automatic

Click the green tick to save.

> **Note:** Always use the exact values Vercel shows you on screen — the values above are standard Vercel DNS records but Vercel may update them.

---

### Step 16 — Add Resend DNS records in Namecheap

Go back to the Resend tab from Step 10. You will see 3–4 DNS records to add.

For each record Resend shows:
1. Click **Add New Record** in Namecheap
2. Match the **Type**, **Host**, and **Value** exactly as shown in Resend
3. Click the green tick to save

These records are usually:
- One **TXT** record for domain verification
- Two or three records to enable email sending (SPF, DKIM)

---

### Step 17 — Wait for DNS to propagate

DNS changes take between **15 minutes and 48 hours** to take effect worldwide. Usually it is under an hour.

1. Go back to Vercel → Settings → Domains
2. The domain status will show a spinning indicator, then change to a green tick ✓ when it is live
3. Once green, open `https://leoelholdings.com` in your browser
4. Your site is live

---

### Step 18 — Verify the contact form works

1. Open your live site
2. Fill in the contact form completely
3. Submit it
4. Check `hello@leoelholdings.com` — you should receive the email within a few seconds
5. If no email arrives within 5 minutes, check the Resend dashboard → **Logs** to see if there was a delivery error

---

## PART 5 — Ongoing Updates

### How to update content after launch

Whenever you want to change the text, phone number, or anything else:

1. Open the project folder on your Desktop
2. Find and edit the relevant file (see the table below)
3. Save the file
4. Open **GitHub Desktop**
5. You will see the changed file listed on the left
6. Type a short note in the **Summary** box (e.g. `Update phone number`)
7. Click **Commit to main**
8. Click **Push origin**
9. Vercel automatically detects the change and rebuilds your site within 60 seconds

**Which file to edit for common changes:**

| What you want to change | File to open |
|---|---|
| Hero headline or body copy | `components/Hero.tsx` |
| Contact details (phone, address, email) | `components/Footer.tsx` |
| Page title and SEO description | `app/layout.tsx` |
| Brand colours | `tailwind.config.ts` |
| Form enquiry options | `components/ContactForm.tsx` |

To open these files: right-click the file → **Open With → TextEdit** (for quick edits) or download **Visual Studio Code** (free, better for editing code files).

---

## HELP & TROUBLESHOOTING

| Problem | Solution |
|---|---|
| Build fails on Vercel | Check the build log in Vercel. The most common cause is a missing environment variable. Double-check all three variables in Vercel → Settings → Environment Variables. |
| Domain not connecting | DNS can take up to 48 hours. Check the Vercel domain panel — when it shows a green tick, it is done. |
| Contact form not sending | Open Resend → Logs to see the error. Usually caused by an unverified domain or wrong API key. |
| Site shows Vercel's default page | Make sure you deployed from the correct GitHub repository. |
| Need to change the Resend API key | Go to Vercel → Settings → Environment Variables → find `RESEND_API_KEY` → Edit → paste the new key → Save. Then go to Deployments → click the three dots on the latest deployment → Redeploy. |

---

## SUMMARY CHECKLIST

- [ ] GitHub account created
- [ ] GitHub Desktop installed and signed in
- [ ] Repository created and files uploaded
- [ ] Vercel account created and linked to GitHub
- [ ] Three environment variables added to Vercel
- [ ] Site deployed on Vercel (green Congratulations screen)
- [ ] Resend account created and API key saved
- [ ] Resend domain verified
- [ ] Domain added in Vercel settings
- [ ] Vercel DNS records added in Namecheap
- [ ] Resend DNS records added in Namecheap
- [ ] Domain shows green tick in Vercel
- [ ] Contact form tested and email received

---

*Guide prepared for Leoel Holdings — May 2026*
