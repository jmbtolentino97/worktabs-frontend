<template>
  <div class="w-full min-h-screen bg-neutral-50 font-sans">
    <div class="flex flex-col">
      <div class="bg-white shadow-md w-full border-b border-neutral-200">
        <div class="container mx-auto px-4">
          <div class="flex justify-between items-center py-4">
            <div class="flex items-center">
              <img src="../assets/logo.png" class="w-9 h-9" />
              <h1 class="text-2xl font-bold text-primary-700">Worktabs</h1>
            </div>
            <nav class="flex items-center">
              <ul class="flex space-x-2">
                <li
                  class="py-2 px-3 hover:bg-neutral-100 rounded-md transition-colors duration-200"
                >
                  <a href="#" class="flex items-center text-neutral-600 hover:text-primary-700">
                    <span class="material-symbols-outlined mr-2">dashboard</span>
                    Dashboard
                  </a>
                </li>
                <li class="py-2 px-3 bg-primary-50 rounded-md border-b-2 border-primary-700">
                  <a href="#" class="flex items-center text-primary-700 font-medium">
                    <span class="material-symbols-outlined mr-2">timer</span>
                    Track Time
                  </a>
                </li>
                <li
                  class="py-2 px-3 hover:bg-neutral-100 rounded-md transition-colors duration-200"
                >
                  <a href="#" class="flex items-center text-neutral-600 hover:text-primary-700">
                    <span class="material-symbols-outlined mr-2">bar_chart</span>
                    Report
                  </a>
                </li>
                <li
                  class="py-2 px-3 hover:bg-neutral-100 rounded-md transition-colors duration-200"
                >
                  <a href="#" class="flex items-center text-neutral-600 hover:text-primary-700">
                    <span class="material-symbols-outlined mr-2">settings</span>
                    Manage
                  </a>
                </li>
                <li
                  class="py-2 px-3 hover:bg-neutral-100 rounded-md transition-colors duration-200 ml-2 relative group"
                >
                  <details class="inline-block">
                    <summary
                      class="flex items-center text-neutral-600 hover:text-primary-700 cursor-pointer list-none"
                    >
                      <span class="material-symbols-outlined mr-2">account_circle</span>
                      Profile
                      <span
                        class="material-symbols-outlined ml-1 text-sm transition-transform duration-200 group-open:rotate-180"
                        >expand_more</span
                      >
                    </summary>
                    <div
                      class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-neutral-200"
                    >
                      <a
                        href="#"
                        class="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 flex items-center"
                      >
                        <span class="material-symbols-outlined mr-2 text-sm">settings</span>
                        Profile &amp; Settings
                      </a>
                      <a
                        href="#"
                        class="block px-4 py-2 text-sm text-red-600 hover:bg-neutral-100 flex items-center"
                      >
                        <span class="material-symbols-outlined mr-2 text-sm">logout</span>
                        Logout
                      </a>
                    </div>
                  </details>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
      <div class="flex-1 p-6 bg-neutral-50">
        <router-view />
      </div>
    </div>
  </div>
</template>
