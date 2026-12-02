import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi
} from "vitest"
import authService from "../services/authService"
import habitService from "../services/habitService"

const HABITS_KEY = "questlife_habits_test"

function dateKey(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")

    return `${year}-${month}-${day}`
}

function storeHabits(habits) {
    localStorage.setItem(
        HABITS_KEY,
        JSON.stringify(habits)
    )
}

function readHabits() {
    return JSON.parse(
        localStorage.getItem(HABITS_KEY)
    )
}

function makeHabit(overrides = {}) {
    return {
        id: "habit-1",
        frequency: "daily",
        daysOfWeek: [],
        completions: [],
        failed: false,
        failedAt: null,
        failedDates: [],
        streak: 0,
        bestStreak: 0,
        ...overrides
    }
}

describe("habitService daily status", () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date(2026, 11, 2, 12))
        localStorage.clear()

        vi.spyOn(
            authService,
            "isAuthenticated"
        ).mockReturnValue(true)
        vi.spyOn(
            authService,
            "getUserStorageKey"
        ).mockReturnValue(HABITS_KEY)
    })

    afterEach(() => {
        vi.restoreAllMocks()
        vi.useRealTimers()
        localStorage.clear()
    })

    it("recognizes a failure recorded today", () => {
        const today = dateKey(new Date())
        const habit = makeHabit({
            failed: true,
            failedAt: new Date().toISOString(),
            failedDates: [today]
        })

        expect(
            habitService.isFailedToday(habit)
        ).toBe(true)
    })

    it("appends today's failure without discarding previous failure dates", () => {
        const previousFailure = "2026-11-30"
        const habit = makeHabit({
            failedAt: new Date(2026, 10, 30, 12).toISOString(),
            failedDates: [previousFailure]
        })
        storeHabits([habit])

        const result =
            habitService.failHabit(habit.id)
        const savedHabit = readHabits()[0]

        expect(result.success).toBe(true)
        expect(savedHabit.failedDates).toEqual([
            previousFailure,
            dateKey(new Date())
        ])
        expect(
            habitService.isFailedToday(savedHabit)
        ).toBe(true)
    })

    it("does not treat yesterday's persistent failure flag as today's failure", () => {
        const yesterday = new Date(2026, 11, 1, 12)
        const habit = makeHabit({
            failed: true,
            failedAt: yesterday.toISOString(),
            failedDates: [dateKey(yesterday)]
        })

        expect(
            habitService.isFailedToday(habit)
        ).toBe(false)
    })

    it("supports legacy habits that only have failedAt", () => {
        const today = {
            failedAt: new Date().toISOString()
        }
        const yesterday = new Date(2026, 11, 1, 12)
        const oldFailedHabit = {
            failed: true,
            failedAt: yesterday.toISOString()
        }

        expect(
            habitService.isFailedToday(today)
        ).toBe(true)
        expect(
            habitService.isFailedToday({
                failedAt: yesterday.toISOString()
            })
        ).toBe(false)
        expect(
            habitService.isFailedToday(oldFailedHabit)
        ).toBe(false)
    })

    it("allows a scheduled habit with no completion or failure to remain pending", () => {
        const habit = makeHabit()
        storeHabits([habit])

        expect(
            habitService.isScheduledForToday(habit.id)
        ).toBe(true)
        expect(
            habitService.isCompletedToday(habit)
        ).toBe(false)
        expect(
            habitService.isFailedToday(habit)
        ).toBe(false)
        expect(
            habitService.canCompleteToday(habit.id)
        ).toEqual({ allowed: true })
    })

    it("recognizes a habit completed today instead of marking it pending", () => {
        const completedAt = new Date(2026, 11, 2, 9)
        const habit = makeHabit({
            completions: [completedAt.toISOString()],
            lastCompletedAt: completedAt.toISOString()
        })
        storeHabits([habit])

        expect(
            habitService.isCompletedToday(habit)
        ).toBe(true)
        expect(
            habitService.isFailedToday(habit)
        ).toBe(false)
        expect(
            habitService.canCompleteToday(habit.id)
        ).toEqual({
            allowed: false,
            reason: "already-completed-today"
        })
    })

    it("preserves previous failure dates when the habit is completed", () => {
        const yesterday = new Date(2026, 11, 1, 12)
        const previousFailure = dateKey(yesterday)
        const habit = makeHabit({
            failed: true,
            failedAt: yesterday.toISOString(),
            failedDates: [previousFailure]
        })
        storeHabits([habit])

        const result =
            habitService.completeHabit(habit.id)
        const savedHabit = readHabits()[0]

        expect(result.success).toBe(true)
        expect(savedHabit.failedDates).toEqual([
            previousFailure
        ])
        expect(savedHabit.failedAt).toBe(
            yesterday.toISOString()
        )
        expect(savedHabit.failed).toBe(false)
    })
})
