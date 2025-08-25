<script setup>

</script>

<template>
    <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-center">

        <!-- Big Error Code -->
        <h1 class="text-[120px] md:text-[160px] font-extrabold text-blue-600 leading-none">
            404
        </h1>

        <!-- Oops message -->
        <h2 class="mt-4 text-3xl md:text-4xl font-bold text-gray-800">Oops! Page Not Found</h2>
        <p class="mt-3 text-gray-600 max-w-md">
            The page you’re looking for doesn’t exist or has been moved. Don’t worry, let’s get you back on track.
        </p>

        <!-- Button -->
        <div class="mt-8 flex flex-col sm:flex-row gap-4">
            <a href="/" class="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
                Go Home
            </a>
            <a href="/jobs" class="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl shadow hover:bg-gray-300 transition">
                Browse Jobs
            </a>
        </div>

        <!-- Illustration -->
        <div class="mt-12">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor" class="text-red-600/50 size-12">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
        </div>
    </div>
</template>
