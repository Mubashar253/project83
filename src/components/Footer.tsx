export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-8">
      <div className="container mx-auto text-center">
        <p>© {new Date().getFullYear()} Solar Energy | Malik Mubashar Hassan</p>
        <div className="flex justify-center gap-4 mt-3">
          <a href="https://wa.me/qr/ZS4HO46H2TEEF1" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="https://www.instagram.com/mubasha_hassan/?utm_source=qr&r=nametag" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/share/1FHxs17RDr/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="http://2tiktok.com/@mubashar_hassan12" target="_blank" rel="noreferrer">TikTok</a>
        </div>
      </div>
    </footer>
  );
}
