---
title: "Privacy Policy"
---

Anty, Inc. ("we") explains below how information is handled in the running course app "Eraby" (the "App").

## 1. Our approach

- The App has no accounts. You don't need to register a name, email address or anything else.
- Courses you create and save are stored only on your device. They are not stored on our servers.
- We don't collect advertising identifiers (such as the IDFA). We don't show ads, and we don't track you across other companies' apps or websites.

## 2. Information we handle and why

### 2.1 Location

- The App accesses your device's location only if you allow it, and only while you are using the App. It never accesses location in the background.
- Your current location is used to show where you are on the map and as the start point of a course.
- When you create a course, the start, end and intermediate points (latitude and longitude) are sent through a relay server that we operate to the routing provider listed in section 3.
- The relay server doesn't store locations or IP addresses. It records only the number of requests per day, country, mode (loop / point to point) and result, and the total daily usage. IP addresses are used momentarily, only to prevent an excessive number of requests in a short time.
- The routing provider stores the points it receives for a short period (according to the provider, generally no longer than 24 hours) to count usage and investigate problems. Requests reach the provider from our relay server, so your IP address and any information that identifies you or your device are not sent to it.

### 2.2 Map display and place search

- The base map and the search for addresses and places use features provided by your device's operating system (on iOS, Apple Maps and Apple's location services). The area of the map you view, the words you search for and the points you choose are sent to the OS provider and handled under its privacy policy.

### 2.3 Usage statistics

- To improve the App, we send the following events and properties to the analytics service Aptabase (section 3):
  - App opened (display language, distance unit)
  - Course generation started / succeeded / failed (mode [loop / point to point], distance band [under 3 km, 3–5 km, 5–10 km, 10–20 km, 20 km or more], number of options created, type of failure)
  - Course saved, GPX exported, run map opened (mode, distance band)
  - Information attached automatically: OS name and version, app version, time sent, and a temporary number that is regenerated each time the App starts
- Locations (coordinates), search terms, addresses and course names are never sent.
- No persistent user or device identifier and no advertising identifier is used. Aptabase states that it derives an anonymous value that changes daily from data such as the IP address at the time of receipt, uses it for counting, and does not store the IP address itself.
- You can turn this off at any time under Settings > "Share usage statistics" in the App. **[TO CONFIRM: whether on-by-default (opt-out) is acceptable, and whether prior consent is needed for users in the EU and similar regions]**

### 2.4 Crash and error reports

- To investigate problems, when the App crashes or an error occurs we send the following to the error monitoring service Sentry (section 3):
  - The error and where it happened (stack trace), and the time
  - Device model, OS name and version, app version, and device state such as free memory
- The App is configured not to include locations (coordinates), search terms or course names.
- Reports of crashes carry a random identifier that the Sentry SDK creates for each installation of the App. It is used to group reports from the same installation and is not linked to your name or to any hardware identifier. It is deleted when you delete the App.
- The App is configured not to include IP addresses in reports. **[TO CONFIRM: once the Sentry project is created, enable "Prevent Storing of IP Addresses" and remove this mark]**
- **[TO CONFIRM: crash reports are currently not stopped by the "Share usage statistics" switch. Decide whether to make them stoppable or to state this here.]**

### 2.5 App updates

- To deliver bug fixes and similar changes, the App connects to Expo's update servers (section 3) when it starts and checks for updates. If there is an update, the App downloads it and uses it from the next start.
- The following information is sent:
  - A random identifier created for each installation of the App. It is not tied to your name or to any hardware number, and it is removed when you delete the App.
  - The operating system, the app version, the ID of the update in use, and the name of the update channel
  - The IDs of updates that failed to start, and the text of the error if the App could not start the previous time (up to 1,024 characters)
- The connection also exposes your IP address to Expo. Expo states that it stores the identifier and the IP address with each request record, and uses them to count the installations that received an update, to measure usage, and to decide which installations receive an update during a gradual rollout. Expo also states that it deletes the error text after three days, and that it does not use this information for advertising or combine it with information from other apps.
- This connection is made regardless of the "Share usage statistics" setting. It cannot be turned off in the App.

### 2.6 Contacting us

- If you email us, we use your email address, your message, and the app version, build number, OS version and device language added automatically to the message, to reply and to investigate problems. We keep these for as long as needed to reply and to investigate problems.

### 2.7 Information stored on your device

- Saved courses (name, route, distance, creation date), settings (language, units, pace and so on), the last map area and course you viewed, and the number of courses created that day are stored on your device. They are removed when you delete the App.

## 3. Third-party services

For the purposes in section 2, we use the following services.

| Provider | Location | Purpose | Information sent |
| --- | --- | --- | --- |
| Geoapify GmbH | Germany | Route calculation | Start, end and intermediate points (generally deleted within 24 hours) |
| Cloudflare, Inc. | United States | Operating the relay server | The points above (in transit only, not stored); IP address (used momentarily for rate limiting) |
| Apple Inc. | United States | Map display, place search | Map area viewed, search terms, locations |
| Technov Solutions SRL (Aptabase) | Romania **[TO CONFIRM: data region (EU [Germany] or United States, decided when the App Key is issued)]** | Usage statistics | Items in 2.3 |
| Functional Software, Inc. (Sentry) | United States **[TO CONFIRM: data region, decided when the Sentry project is created]** | Crash and error reports | Items in 2.4 |
| 650 Industries, Inc. (Expo) | United States | App update delivery | Items in 2.5 |

- Route data is based on OpenStreetMap (© OpenStreetMap contributors).

## 4. Sharing with others

Except where required by law, we don't provide your information to anyone other than the providers in section 3. We never sell information.

## 5. Security

We keep the information we handle to a minimum and take measures such as encrypting communications (HTTPS) to prevent leaks and misuse.

## 6. Your choices and rights

- You can change location access at any time in your device's Settings. Without it, you can still create courses by choosing points on the map or by searching.
- You can stop usage statistics in the App's Settings.
- You can delete saved courses in the App.
- To request access to, correction of or deletion of information we hold about you, contact us at the address in section 9. Because we don't collect information that identifies you when you use the App, we cannot extract a specific person's data from the usage statistics.
- If the laws of the country or region where you live (such as the EU General Data Protection Regulation or the laws of the State of California) give you rights such as access, correction, deletion or objection to the handling of your information, you can exercise them by contacting us at the address in section 9. You may also have the right to lodge a complaint with the supervisory authority where you live.

## 7. Children

The App is not directed primarily at children. It is not intended for children under 13.

## 8. Changes

We may revise this policy when necessary. We will announce important changes in the App or on our website.

## 9. Contact

Anty, Inc.
7F Cross Gate, 1-101-1 Sakuragicho, Naka-ku, Yokohama, Kanagawa, Japan
Email: support@anty.jp
