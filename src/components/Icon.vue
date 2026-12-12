<script setup lang="ts">
const icons = {
  search: "M21 21l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",
  copy: "M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V9ZM5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2",
  replay: "M20 4v6h-6 M20 10a8 8 0 1 0-.9 6",
  down: "m6 9 6 6 6-6",
  up: "M5 4h14M6 13l6-6 6 6M12 7v13",
  prompt: "m4 6 6 6-6 6m8 0h8",
  calendar:
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7.5 3v4M16.5 3v4M3 10h18",
  person: "M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
  flag: "M5 21V4c5.4-4 9 3.5 15 0v10c-6 3.5-9.6-4-15 0",
  bell: "M5.5 9a6.5 6.5 0 0 1 13 0c0 4.2 1.5 6 2.3 7.1a1.1 1.1 0 0 1-.9 1.8H4.1a1.1 1.1 0 0 1-.9-1.8C4 15 5.5 13.2 5.5 9ZM9.6 20.5a2.8 2.8 0 0 0 4.8 0",
  paw: "M12 10.2c2.5 0 3.7 1.5 4.7 3.1 1.2 2 3.5 3.2 3.5 5.6 0 2.1-1.7 3.5-4.1 3.5-1.7 0-2.7-.5-4.1-.5s-2.4.5-4.1.5c-2.4 0-4.1-1.4-4.1-3.5 0-2.4 2.3-3.6 3.5-5.6 1-1.6 2.2-3.1 4.7-3.1ZM6 5.2a3.55 2.47 80 1 0 4.85-.85A3.55 2.47 80 1 0 6 5.2Zm12 0a3.55 2.47 100 1 1-4.85-.85A3.55 2.47 100 1 1 18 5.2ZM.75 11.2A3.2 2.27 65 1 0 4.86 9.28 3.2 2.27 65 1 0 .75 11.2Zm22.5 0a3.2 2.27 115 1 1-4.11-1.92 3.2 2.27 115 1 1 4.11 1.92Z",
  close: "M5 5l14 14M5 19 19 5",
  check: "M4 12l5 5L20 6",
  menu: "M3 5h18M3 12h18M3 19h18",
  bot: "M12 4.5V7 M3.5 16a8.5 8.5 0 0 1 17 0v.8c0 2.9-1.8 4.2-4.8 4.2H8.3c-3 0-4.8-1.3-4.8-4.2Z M9.7 12.3v2.1 M14.3 12.3v2.1",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2",
};
defineProps<{ name: keyof typeof icons }>();
</script>

<template>
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="icons[name]" :stroke-width="name === 'bot' ? 2.2 : undefined" />
    <circle v-if="name === 'bot'" cx="12" cy="3.3" r="2" fill="currentColor" stroke="none" />
  </svg>
</template>
