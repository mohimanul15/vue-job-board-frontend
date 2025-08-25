<template>
  <footer class="bg-gray-900 text-gray-200 py-12">
    <div class="max-w-7xl mx-auto px-6 md:flex md:justify-between md:items-start space-y-8 md:space-y-0">

      <!-- Branding -->
      <div class="md:w-1/4">
        <h1 class="text-2xl font-bold text-blue-500">JobConnect</h1>
        <p class="mt-4 text-gray-400">
          Connecting talent with opportunity. Your dream job is just a click away.
        </p>
      </div>

      <!-- Navigation Links -->
      <div class="md:w-1/4">
        <h2 class="font-semibold mb-4">Quick Links</h2>
        <ul class="space-y-2">
          <li><a href="/" class="hover:text-blue-500 transition">Home</a></li>
          <li><a href="/jobs" class="hover:text-blue-500 transition">Jobs</a></li>
          <li><a href="/about" class="hover:text-blue-500 transition">About Us</a></li>
          <li><a href="/contact" class="hover:text-blue-500 transition">Contact</a></li>
        </ul>
      </div>

      <!-- Company Links -->
      <div class="md:w-1/4">
        <h2 class="font-semibold mb-4">Company</h2>
        <ul class="space-y-2">
          <li><a href="/privacy" class="hover:text-blue-500 transition">Privacy Policy</a></li>
          <li><a href="/terms" class="hover:text-blue-500 transition">Terms of Service</a></li>
          <li><a href="/careers" class="hover:text-blue-500 transition">Careers</a></li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div class="md:w-1/4">
        <h2 class="font-semibold mb-4">Subscribe</h2>
        <p class="text-gray-400 mb-4">Get the latest job updates and career tips.</p>
        <form class="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            placeholder="Your email"
            class="px-4 py-2 rounded-lg border border-gray-700 bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            class="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="mt-12 border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center">
      <p class="text-gray-500 text-sm">&copy; 2025 JobConnect. All rights reserved.</p>
      <div class="flex space-x-4 mt-4 md:mt-0">
        <a href="#" class="hover:text-blue-500 transition">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M24 4.557a9.85 9.85 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.864 9.864 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.384 4.482A13.942 13.942 0 0 1 1.671 3.149 4.916 4.916 0 0 0 3.195 9.723a4.9 4.9 0 0 1-2.229-.616v.06a4.918 4.918 0 0 0 3.946 4.827 4.903 4.903 0 0 1-2.224.085 4.918 4.918 0 0 0 4.59 3.417A9.867 9.867 0 0 1 0 19.54a13.945 13.945 0 0 0 7.548 2.212c9.056 0 14.009-7.506 14.009-14.009 0-.213-.005-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z"
            />
          </svg>
        </a>
        <a href="#" class="hover:text-blue-500 transition">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.228.792 24 1.771 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.66-4.788 1.325 0 2.464.099 2.796.143v3.24l-1.918.001c-1.504 0-1.795.716-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.208 24 24 23.228 24 22.271V1.729C24 .774 23.208 0 22.225 0z"
            />
          </svg>
        </a>
        <a href="#" class="hover:text-blue-500 transition">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.32 3.608 1.296.975.975 1.233 2.242 1.295 3.608.058 1.266.069 1.645.069 4.851s-.012 3.584-.07 4.85c-.062 1.366-.32 2.633-1.295 3.608-.975.975-2.242 1.233-3.608 1.295-1.266.058-1.645.069-4.851.069s-3.584-.012-4.85-.07c-1.366-.062-2.633-.32-3.608-1.295-.975-.975-1.233-2.242-1.295-3.608C2.175 15.647 2.163 15.268 2.163 12s.012-3.584.07-4.85c.062-1.366.32-2.633 1.295-3.608.975-.975 2.242-1.233 3.608-1.295C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.014 7.052.072 5.78.13 4.606.413 3.635 1.384 2.664 2.355 2.38 3.529 2.322 4.801.264 8.332 0 12 0 12s.264 3.668 2.322 7.199c.058 1.272.342 2.446 1.313 3.417.971.971 2.145 1.255 3.417 1.313C8.332 23.986 8.741 24 12 24s3.668-.014 7.199-2.322c1.272-.058 2.446-.342 3.417-1.313.971-.971 1.255-2.145 1.313-3.417C23.736 15.668 24 12 24 12s-.264-3.668-2.322-7.199c-.058-1.272-.342-2.446-1.313-3.417-.971-.971-2.145-1.255-3.417-1.313C15.668.014 15.259 0 12 0z"
            />
            <path
              d="M12 5.838A6.162 6.162 0 1 0 18.162 12 6.169 6.169 0 0 0 12 5.838zm0 10.162A3.999 3.999 0 1 1 16 12 3.999 3.999 0 0 1 12 16z"
            />
            <circle cx="18.406" cy="5.594" r="1.44" />
          </svg>
        </a>
      </div>
    </div>

  </footer>
</template>

<script setup>
// No script needed for static footer
</script>
