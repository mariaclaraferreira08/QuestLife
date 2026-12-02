<script setup>
import { computed } from "vue"

const props = defineProps({
    name: {
        type: String,
        required: true
    },
    size: {
        type: [Number, String],
        default: 18
    },
    tone: {
        type: String,
        default: ""
    }
})

const iconPaths = {
    home: [
        "M3 10.5 12 3l9 7.5",
        "M5 9.5V21h14V9.5",
        "M9 21v-7h6v7"
    ],
    sword: [
        "m14.5 5.5 4-4 4 4-4 4",
        "m17 3 4 4",
        "m15 6-9.5 9.5",
        "m5 15-3 6 6-3",
        "m4.5 15.5 4 4"
    ],
    coins: [
        "M12 8c4.4 0 8-1.6 8-3.5S16.4 1 12 1 4 2.6 4 4.5 7.6 8 12 8Z",
        "M4 4.5v5c0 1.9 3.6 3.5 8 3.5 1.5 0 2.9-.2 4.1-.6",
        "M4 9.5v5C4 16.4 7.6 18 12 18c1.1 0 2.1-.1 3-.3",
        "M20 9.5v5",
        "M8 21h10a3 3 0 0 0 3-3v-1a3 3 0 0 0-3-3h-2a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3Z"
    ],
    check: [
        "m5 12 4 4L19 6"
    ],
    checkCircle: [
        "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        "m8 12 2.5 2.5L16 9"
    ],
    checkSquare: [
        "M8 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-3",
        "m8 12 3 3L21 5"
    ],
    close: [
        "m6 6 12 12",
        "M18 6 6 18"
    ],
    xCircle: [
        "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
        "m9 9 6 6",
        "m15 9-6 6"
    ],
    circle: [
        "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
    ],
    circleDot: [
        "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
        "M12 12h.01"
    ],
    calendar: [
        "M8 2v4",
        "M16 2v4",
        "M3 9h18",
        "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
    ],
    flame: [
        "M12 22c4.4 0 7-3 7-7 0-3.2-1.7-5.8-4.5-8-.2 2-1.2 3.4-2.5 4.2C12 7.5 10 4.8 7 3c.4 3.7-.5 5.5-2 7.5C3.8 12.1 3 13.5 3 15c0 4 3.2 7 9 7Z",
        "M12 22c-2 0-3.5-1.4-3.5-3.2 0-1.5.8-2.6 2-3.8.8 1.2 1.8 1.9 2.8 2.5.8 1.8.3 4.5-1.3 4.5Z"
    ],
    potion: [
        "M9 3h6",
        "M10 3v5l-5.5 9.2A3.2 3.2 0 0 0 7.2 22h9.6a3.2 3.2 0 0 0 2.7-4.8L14 8V3",
        "M7.5 15h9"
    ],
    logout: [
        "M10 17l5-5-5-5",
        "M15 12H3",
        "M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"
    ],
    plus: [
        "M12 5v14",
        "M5 12h14"
    ],
    minus: [
        "M5 12h14"
    ],
    chevronLeft: [
        "m15 18-6-6 6-6"
    ],
    chevronRight: [
        "m9 18 6-6-6-6"
    ],
    chevronDown: [
        "m6 9 6 6 6-6"
    ],
    chevronUp: [
        "m18 15-6-6-6 6"
    ],
    arrowLeft: [
        "M19 12H5",
        "m12 19-7-7 7-7"
    ],
    arrowRight: [
        "M5 12h14",
        "m12 5 7 7-7 7"
    ],
    gift: [
        "M20 12v10H4V12",
        "M2 7h20v5H2z",
        "M12 7v15",
        "M12 7H7.5a2.5 2.5 0 1 1 2.5-2.5C10 6 12 7 12 7Z",
        "M12 7h4.5A2.5 2.5 0 1 0 14 4.5C14 6 12 7 12 7Z"
    ],
    backpack: [
        "M6 8V6a6 6 0 0 1 12 0v2",
        "M5 8h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z",
        "M8 12h8v5H8z",
        "M3 12H1v5h2",
        "M21 12h2v5h-2"
    ],
    shield: [
        "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z",
        "m9 12 2 2 4-4"
    ],
    star: [
        "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"
    ],
    crown: [
        "m2 7 5 4 5-7 5 7 5-4-2 13H4L2 7Z",
        "M5 20h14"
    ],
    warning: [
        "m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z",
        "M12 9v4",
        "M12 17h.01"
    ],
    info: [
        "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
        "M12 11v5",
        "M12 8h.01"
    ],
    eye: [
        "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z",
        "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    ],
    eyeOff: [
        "m3 3 18 18",
        "M10.6 10.6a2 2 0 0 0 2.8 2.8",
        "M9.9 5.2A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a15.7 15.7 0 0 1-3.1 3.8",
        "M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.7 10.7 0 0 0 4.1-.8"
    ],
    clock: [
        "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
        "M12 6v6l4 2"
    ],
    repeat: [
        "M17 2l4 4-4 4",
        "M3 11V9a3 3 0 0 1 3-3h15",
        "m7 22-4-4 4-4",
        "M21 13v2a3 3 0 0 1-3 3H3"
    ],
    filter: [
        "M4 4h16l-6.5 7.5v6l-3 2v-8L4 4Z"
    ],
    sparkle: [
        "m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z",
        "m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z",
        "m5 2 .7 1.3L7 4l-1.3.7L5 6l-.7-1.3L3 4l1.3-.7L5 2Z"
    ],
    quest: [
        "M12 2 21 7v10l-9 5-9-5V7l9-5Z",
        "m8 12 2.5 2.5L16 9"
    ],
    heart: [
        "M20.8 8.6c0 5.4-8.8 11.4-8.8 11.4S3.2 14 3.2 8.6A4.6 4.6 0 0 1 12 6.2a4.6 4.6 0 0 1 8.8 2.4Z"
    ],
    trophy: [
        "M8 21h8",
        "M12 17v4",
        "M7 4h10v5a5 5 0 0 1-10 0V4Z",
        "M7 6H4v2a4 4 0 0 0 4 4",
        "M17 6h3v2a4 4 0 0 1-4 4"
    ],
    target: [
        "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
        "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",
        "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
    ]
}

const tones = {
    neutral: "var(--icon-silver)",
    arcane: "var(--icon-arcane)",
    gold: "var(--icon-gold)",
    danger: "var(--icon-danger)",
    success: "var(--icon-success)",
    muted: "var(--icon-muted)"
}

const iconTones = {
    coins: "gold",
    crown: "gold",
    flame: "gold",
    gift: "gold",
    trophy: "gold",
    star: "arcane",
    potion: "arcane",
    shield: "arcane",
    sparkle: "arcane",
    quest: "arcane",
    heart: "danger",
    warning: "danger",
    xCircle: "danger",
    check: "success",
    checkCircle: "success",
    checkSquare: "success",
    circle: "muted",
    circleDot: "muted",
    calendar: "muted",
    clock: "muted",
    filter: "muted",
    info: "muted"
}

const icon = computed(() => {
    const paths = iconPaths[props.name]

    if (!paths) {
        throw new Error(
            `Unknown QuestLife icon: ${props.name}`
        )
    }

    return paths
})

const iconColor = computed(() =>
    tones[props.tone] ||
    tones[iconTones[props.name]] ||
    tones.neutral
)
</script>

<template>
    <svg
        class="app-icon"
        :width="size"
        :height="size"
        viewBox="0 0 24 24"
        fill="none"
        :stroke="iconColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        focusable="false"
    >
        <path
            v-for="(path, index) in icon"
            :key="`${name}-${index}`"
            :d="path"
        />
    </svg>
</template>

<style scoped>
.app-icon {
    display: inline-block;
    flex: 0 0 auto;
    vertical-align: middle;
}
</style>
