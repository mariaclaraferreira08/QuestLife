import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import authService from './services/authService'
import taskService from './services/taskService'
import habitService from './services/habitService'
import dailyService from './services/dailyService'
import gameService from './services/gameService'
import playerService from './services/playerService'
import debugService from './services/debugService'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './style.css'

const { log, track } = debugService

log('info', 'App', 'Iniciando aplicação')

track(authService, 'Autenticação', [
    'register',
    'login',
    'logout'
])

track(taskService, 'Tarefas', [
    'addTask',
    'updateTask',
    'completeTask',
    'failTask',
    'removeTask',
    'addSubtask',
    'toggleSubtask'
])

track(habitService, 'Hábitos', [
    'addHabit',
    'updateHabit',
    'removeHabit',
    'completeHabit',
    'failHabit'
])

track(dailyService, 'Diárias', [
    'addDaily',
    'updateDaily',
    'removeDaily',
    'completeDaily',
    'failDaily'
])

track(gameService, 'Sistema de jogo', [
    'addXP',
    'levelUp',
    'addCoins',
    'removeCoins',
    'takeDamage',
    'rewardPlayer',
    'punishPlayer',
    'completeTaskById',
    'failTaskById',
    'completeHabitById',
    'failHabitById',
    'completeDailyById',
    'failDailyById'
])

track(playerService, 'Jogador', [
    'loadCurrentPlayer',
    'clearCurrentPlayer',
    'updatePlayer',
    'resetHealth',
    'claimWelcomeGift',
    'addItem',
    'removeItem',
    'setActiveEffect',
    'clearActiveEffect'
])

const app = createApp(App)

app.config.errorHandler = (error, instance, info) => {
    log('error', 'Vue', 'Erro em componente', {
        message: error instanceof Error ? error.message : String(error),
        info
    })
}

window.addEventListener('error', event => {
    log('error', 'JavaScript', 'Erro global', {
        message: event.message,
        file: event.filename,
        line: event.lineno
    })
})

window.addEventListener('unhandledrejection', event => {
    const reason = event.reason

    log('error', 'Promise', 'Rejeição não tratada', {
        message: reason instanceof Error ? reason.message : String(reason)
    })
})

router.afterEach((to, from, failure) => {
    log(failure ? 'warn' : 'info', 'Navegação', 'Mudança de rota', {
        from: from.fullPath,
        to: to.fullPath,
        failed: Boolean(failure)
    })
})

app.use(router)
app.mount('#app')

log('info', 'App', 'Aplicação montada com sucesso')
