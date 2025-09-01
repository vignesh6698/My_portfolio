export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 dark:border-gray-800">
      <div className="container py-8 text-center text-sm text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} Vikki. All rights reserved.
      </div>
    </footer>
  );
}