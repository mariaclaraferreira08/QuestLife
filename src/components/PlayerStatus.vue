<script setup>
import AppIcon from "./AppIcon.vue"

defineProps({
    player: {
        type: Object,
        required: true
    }
})
</script>

<template>
    <section class="player-status">
        <div class="player-info">
            <h2>{{ player.name }}</h2>
            <span>Nível {{ player.level }}</span>
        </div>

        <div class="status">
            <label>
                <AppIcon name="heart" :size="14" />
                Vida: {{ player.health }}/100
            </label>

            <div class="progress">
                <div
                    class="progress-bar bg-danger"
                    :style="{ width: player.health + '%' }"
                ></div>
            </div>
        </div>

        <div class="status">
            <label>
                <AppIcon name="star" :size="14" />
                XP: {{ player.xp }}/100
            </label>

            <div class="progress">
                <div
                    class="progress-bar"
                    :style="{ width: player.xp + '%' }"
                ></div>
            </div>
        </div>

        <div class="coins">
            <AppIcon name="coins" :size="14" />
            {{ player.coins }} moedas
        </div>
    </section>
</template>

<style scoped>
.player-status {
    max-width: 500px;
    padding: 20px;
    border-radius: 12px;
    background: #212529;
    color: white;
}

.player-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.status {
    margin-top: 15px;
}

.coins {
    margin-top: 15px;
    font-weight: bold;
}
</style>
