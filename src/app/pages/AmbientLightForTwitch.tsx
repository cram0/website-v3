import { Link } from "react-router";

export default function AmbientLightForTwitch() {
  return (
    <div className="flex flex-col gap-6 rounded-lg bg-yellow-200/10 p-6 backdrop-blur-lg">
      <div className="flex items-center gap-4">
        <img
          src="/projects/ambient-light-for-twitch.png"
          alt="Ambient Light for Twitch"
          className="h-16 w-16"
        />
        <h1 className="font-oxanium text-3xl text-yellow-200">
          Ambient Light for Twitch
        </h1>
      </div>
      <p className="leading-relaxed text-gray-200">
        A Chrome extension that adds a soft, colorful glow around the Twitch
        player that follows the colors of the stream. Blur, spread, brightness,
        delay and which Twitch panels turn transparent can all be adjusted from
        the extension's popup.
      </p>

      <section className="mb-8">
        <h2 className="font-oxanium mb-4 border-b-2 border-yellow-200 pb-2 text-2xl font-bold text-white">
          Privacy Policy
        </h2>
        <p className="mb-3 text-sm text-gray-300 italic">
          Last updated: December 9, 2026
        </p>
        <p className="mb-3 leading-relaxed text-gray-200">
          Ambient Light for Twitch does not collect, sell or transmit any
          personal data, and does not store anything on a server.
        </p>
        <ul className="mb-4 ml-6 list-disc space-y-2">
          <li className="leading-relaxed text-gray-200">
            It runs only on twitch.tv pages, to draw the light around the video
            player and make the chosen page panels transparent.
          </li>
          <li className="leading-relaxed text-gray-200">
            The video is only read inside the browser to compute the colors of
            the light. No video, image or page content is recorded or sent
            anywhere.
          </li>
          <li className="leading-relaxed text-gray-200">
            The only information saved is the extension's settings, using
            Chrome's built-in storage (chrome.storage.local). They stay on the
            user's device and are never sent to the developer or any third
            party.
          </li>
          <li className="leading-relaxed text-gray-200">
            The extension uses no cookies, analytics, advertising or remote
            code.
          </li>
          <li className="leading-relaxed text-gray-200">
            Uninstalling the extension removes all of its saved settings.
          </li>
        </ul>
        <p className="leading-relaxed text-gray-200">
          Ambient Light for Twitch is not affiliated with or endorsed by Twitch.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="font-oxanium mb-4 border-b-2 border-yellow-200 pb-2 text-2xl font-bold text-white">
          Contact
        </h2>
        <p className="leading-relaxed text-gray-200">
          Questions about this policy? See the{" "}
          <Link to="/support" className="text-yellow-200 underline">
            Support
          </Link>{" "}
          page.
        </p>
      </section>
    </div>
  );
}
