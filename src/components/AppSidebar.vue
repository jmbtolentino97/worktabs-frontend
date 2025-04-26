<template>
  <aside class="py-6">
    <nav>
      <ul class="space-y-4 px-6">
        <li>
          <router-link to="/" class="text-gray-700 hover:text-blue-600">Dashboard</router-link>
        </li>
        <li>
          <router-link to="/screenshots" class="text-gray-700 hover:text-blue-600"
            >Screenshots</router-link
          >
        </li>
        <li>
          <router-link to="/reports" class="text-gray-700 hover:text-blue-600">Reports</router-link>
        </li>
        <li>
          <router-link to="/timesheets" class="text-gray-700 hover:text-blue-600"
            >Timesheets</router-link
          >
        </li>
        <li>
          <router-link to="/manage" class="text-gray-700 hover:text-blue-600">Manage</router-link>
        </li>
      </ul>
    </nav>
  </aside>
</template>
