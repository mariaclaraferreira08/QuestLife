import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { mount } from "@vue/test-utils"
import { TextEncoder } from "node:util"
import DashboardHero from "../components/dashboard/DashboardHero.vue"
import authService from "../services/authService"

const account = {
    name: "Nova Aventureira",
    email: "nova@example.com",
    password: "Strong!Pass1",
    confirmPassword: "Strong!Pass1"
}

function mountDashboardHero() {
    return mount(DashboardHero, {
        props: {
            player: {
                name: account.name,
                email: account.email,
                level: 1
            }
        }
    })
}

describe("QuestLife welcome message", () => {
    beforeEach(() => {
        localStorage.clear()
        sessionStorage.clear()
        vi.stubGlobal("TextEncoder", TextEncoder)
        vi.stubGlobal("crypto", {
            subtle: {
                digest: vi.fn().mockResolvedValue(
                    new Uint8Array([1, 2, 3]).buffer
                )
            }
        })
    })

    afterEach(() => {
        vi.restoreAllMocks()
        vi.unstubAllGlobals()
        localStorage.clear()
        sessionStorage.clear()
    })

    it("keeps the new-user greeting after registration and a page reload", async () => {
        const result = await authService.register(account)

        expect(result.success).toBe(true)
        expect(authService.getCurrentUser().hasReturned).toBe(false)

        const firstMount = mountDashboardHero()
        expect(firstMount.text()).toContain(
            "SUA JORNADA COMEÇA AGORA, NOVA AVENTUREIRA!"
        )
        firstMount.unmount()

        const reloadedMount = mountDashboardHero()
        expect(reloadedMount.text()).toContain(
            "SUA JORNADA COMEÇA AGORA, NOVA AVENTUREIRA!"
        )
        reloadedMount.unmount()
    })

    it("shows the returning-user greeting after an existing user logs in again", async () => {
        const registration = await authService.register(account)
        expect(registration.success).toBe(true)

        authService.logout()

        const login = await authService.login(
            account.email,
            account.password
        )
        expect(login.success).toBe(true)
        expect(authService.getCurrentUser().hasReturned).toBe(true)

        const wrapper = mountDashboardHero()
        expect(wrapper.text()).toContain(
            "QUE BOM TER VOCÊ DE VOLTA, NOVA AVENTUREIRA!"
        )
        wrapper.unmount()
    })
})
