export default function Footer() {
  return (
    <footer className="bg-black text-white text-center py-6 mt-12">
      <div className="container text-gray-400 text-sm">
        © {new Date().getFullYear()} BodyZone Gym, Khordha, Odisha. All rights
        reserved.
        <div className="mt-2">Designed & Maintained by YourName</div>
      </div>
    </footer>
  );
}
