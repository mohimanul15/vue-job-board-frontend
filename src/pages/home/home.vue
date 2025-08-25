<script setup>
import { ref } from 'vue';
const searchKey = ref('');

console.log(searchKey.value);
</script>

<template>
  <div class="bg-gray-50 min-h-screen">

    <!-- Hero Section -->
    <section class="bg-neutral-700 py-20 py-60 relative overflow-hidden text-center">

      <div class="absolute inset-0 h-full">

        <div class="glowing">

          <span style="--i:1;"></span>

          <span style="--i:2;"></span>

          <span style="--i:3;"></span>

        </div>

        <div class="glowing">

          <span style="--i:1;"></span>

          <span style="--i:2;"></span>

          <span style="--i:3;"></span>

        </div>

        <div class="glowing">

          <span style="--i:1;"></span>

          <span style="--i:2;"></span>

          <span style="--i:3;"></span>

        </div>

        <div class="glowing">

          <span style="--i:1;"></span>

          <span style="--i:2;"></span>

          <span style="--i:3;"></span>

        </div>

      </div>

      <div class="max-w-7xl mx-auto px-6 text-center">
        <h1 class="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Find Your <span class="text-green-600">Dream Job</span> Today
        </h1>
        <p class="mt-4 text-lg text-neutral-200">
          Discover thousands of opportunities across industries and land the career you deserve.
        </p>

        <!-- Search Bar -->
        <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <input 
            type="text"
            v-model="searchKey"
            placeholder="Search for jobs..."
            class="w-full sm:w-96 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          <button class="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
            Search
          </button>
        </div>
      </div>
    </section>

    <!-- Featured Jobs -->
    <section class="max-w-7xl mx-auto px-6 py-16">
      <h2 class="text-2xl font-bold text-gray-900 mb-8 text-center">Featured Jobs</h2>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 class="text-lg font-semibold text-gray-800">Frontend Developer</h3>
          <p class="text-gray-600 mt-2">TechCorp • Remote</p>
          <span class="mt-4 inline-block px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full">
            Full-Time
          </span>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 class="text-lg font-semibold text-gray-800">UI/UX Designer</h3>
          <p class="text-gray-600 mt-2">Designify • New York</p>
          <span class="mt-4 inline-block px-3 py-1 text-sm bg-green-100 text-green-600 rounded-full">
            Part-Time
          </span>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h3 class="text-lg font-semibold text-gray-800">Backend Engineer</h3>
          <p class="text-gray-600 mt-2">CloudWorks • San Francisco</p>
          <span class="mt-4 inline-block px-3 py-1 text-sm bg-purple-100 text-purple-600 rounded-full">
            Remote
          </span>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="bg-white py-16">
      <div class="max-w-7xl mx-auto px-6 text-center">
        <h2 class="text-2xl font-bold text-gray-900 mb-10">How It Works</h2>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="p-6">
            <div
              class="w-14 h-14 mx-auto flex items-center justify-center bg-blue-100 text-blue-600 rounded-full text-xl font-bold">
              1
            </div>
            <h3 class="mt-4 font-semibold text-lg">Create Account</h3>
            <p class="text-gray-600 mt-2">Sign up in minutes and set up your professional profile.</p>
          </div>
          <div class="p-6">
            <div
              class="w-14 h-14 mx-auto flex items-center justify-center bg-green-100 text-green-600 rounded-full text-xl font-bold">
              2
            </div>
            <h3 class="mt-4 font-semibold text-lg">Browse Jobs</h3>
            <p class="text-gray-600 mt-2">Explore jobs tailored to your skills and career goals.</p>
          </div>
          <div class="p-6">
            <div
              class="w-14 h-14 mx-auto flex items-center justify-center bg-purple-100 text-purple-600 rounded-full text-xl font-bold">
              3
            </div>
            <h3 class="mt-4 font-semibold text-lg">Apply & Get Hired</h3>
            <p class="text-gray-600 mt-2">Send applications and start your new career journey.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Call To Action -->
    <section class="bg-blue-600 py-16 text-center text-white">
      <h2 class="text-3xl font-bold">Ready to Take the Next Step?</h2>
      <p class="mt-4 text-lg">Join thousands of job seekers and recruiters today.</p>
      <div class="mt-6">
        <a href="/register"
          class="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl shadow hover:bg-gray-100 transition">
          Get Started
        </a>
      </div>
    </section>

  </div>
</template>

<style scoped>
.hero-section {
  background: #f2f0f0;
  background: radial-gradient(circle, rgba(242, 240, 240, 1) 3%, rgba(148, 233, 195, 1) 100%);
}

.glowing {
  position: relative;
  min-width: 700px;
  height: 550px;
  margin: -150px;
  transform-origin: right;
  animation: colorChange 5s linear infinite;
}

.glowing:nth-child(even) {
  transform-origin: left;
}

@keyframes colorChange {
  0% {
    filter: hue-rotate(0deg);
    transform: rotate(0deg);
  }

  100% {
    filter: hue-rotate(360deg);
    transform: rotate(360deg);
  }
}

.glowing span {
  position: absolute;
  top: calc(80px * var(--i));
  left: calc(80px * var(--i));
  bottom: calc(80px * var(--i));
  right: calc(80px * var(--i));
}

.glowing span::before {
  content: "";
  position: absolute;
  top: 50%;
  left: -8px;
  width: 15px;
  height: 15px;
  background: #f00;
  border-radius: 50%;
}

.glowing span:nth-child(3n + 1)::before {
  background: rgba(134, 255, 0, 1);
  box-shadow: 0 0 20px rgba(134, 255, 0, 1),
    0 0 40px rgba(134, 255, 0, 1),
    0 0 60px rgba(134, 255, 0, 1),
    0 0 80px rgba(134, 255, 0, 1),
    0 0 0 8px rgba(134, 255, 0, .1);
}

.glowing span:nth-child(3n + 2)::before {
  background: rgba(255, 214, 0, 1);
  box-shadow: 0 0 20px rgba(255, 214, 0, 1),
    0 0 40px rgba(255, 214, 0, 1),
    0 0 60px rgba(255, 214, 0, 1),
    0 0 80px rgba(255, 214, 0, 1),
    0 0 0 8px rgba(255, 214, 0, .1);
}

.glowing span:nth-child(3n + 3)::before {
  background: rgba(0, 226, 255, 1);
  box-shadow: 0 0 20px rgba(0, 226, 255, 1),
    0 0 40px rgba(0, 226, 255, 1),
    0 0 60px rgba(0, 226, 255, 1),
    0 0 80px rgba(0, 226, 255, 1),
    0 0 0 8px rgba(0, 226, 255, .1);
}

.glowing span:nth-child(3n + 1) {
  animation: animate 10s alternate infinite;
}

.glowing span:nth-child(3n + 2) {
  animation: animate-reverse 3s alternate infinite;
}

.glowing span:nth-child(3n + 3) {
  animation: animate 12s alternate infinite;
}

@keyframes animate {
  0% {
    transform: rotate(180deg);
  }

  50% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

@keyframes animate-reverse {
  0% {
    transform: rotate(360deg);
  }

  50% {
    transform: rotate(180deg);
  }

  100% {
    transform: rotate(0deg);
  }
}
</style>