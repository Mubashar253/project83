export default function ContactPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-green-600">Contact Us</h1>
      <p className="text-gray-700 mb-6">
        Get in touch with us for any inquiries or project discussions.
      </p>

      <div className="space-y-3 text-gray-800">
        <p>
          📧 Email:{" "}
          <a
            href="mailto:mubashar@example.com"
            className="text-blue-600 hover:underline"
          >
            mubashar@example.com
          </a>
        </p>
        <p>
          📱 WhatsApp:{" "}
          <a
            href="https://wa.me/qr/ZS4HO46H2TEEF1"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            Chat on WhatsApp
          </a>
        </p>
        <p>
          📷 Instagram:{" "}
          <a
            href="https://www.instagram.com/mubasha_hassan/?utm_source=qr&r=nametag"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            Follow on Instagram
          </a>
        </p>
        <p>
          👍 Facebook:{" "}
          <a
            href="https://www.facebook.com/share/1FHxs17RDr/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            Connect on Facebook
          </a>
        </p>
        <p>
          🎵 TikTok:{" "}
          <a
            href="http://2tiktok.com/@mubashar_hassan12"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            Watch on TikTok
          </a>
        </p>
      </div>
    </div>
  );
}
