import { describe, expect, it } from "vitest"
import dailyService from "../services/dailyService"

function localDate(year, month, day) {
    return new Date(year, month - 1, day, 12)
}

function daily({
    startDate,
    repeatEvery = 1,
    daysOfWeek
}) {
    return {
        startDate,
        repeatEvery,
        daysOfWeek
    }
}

describe("dailyService.isScheduledToday", () => {
    it("keeps the weekly schedule on the selected weekdays", () => {
        const item = daily({
            startDate: "2026-12-02",
            daysOfWeek: ["monday", "wednesday"]
        })

        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 2)
            )
        ).toBe(true)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 7)
            )
        ).toBe(true)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 8)
            )
        ).toBe(false)
    })

    it("repeats every two calendar weeks from the week containing startDate", () => {
        const item = daily({
            startDate: "2026-12-02",
            repeatEvery: 2,
            daysOfWeek: ["monday", "wednesday"]
        })

        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 2)
            )
        ).toBe(true)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 9)
            )
        ).toBe(false)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 14)
            )
        ).toBe(true)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 16)
            )
        ).toBe(true)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 28)
            )
        ).toBe(true)
    })

    it("does not schedule before startDate and includes startDate when selected", () => {
        const item = daily({
            startDate: "2026-12-02",
            repeatEvery: 2,
            daysOfWeek: ["wednesday"]
        })

        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 1)
            )
        ).toBe(false)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 12, 2)
            )
        ).toBe(true)
    })

    it("keeps the weekly interval aligned across year boundaries", () => {
        const item = daily({
            startDate: "2026-12-30",
            repeatEvery: 2,
            daysOfWeek: ["monday"]
        })

        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2027, 1, 4)
            )
        ).toBe(false)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2027, 1, 11)
            )
        ).toBe(true)
    })

    it("does not drift across a daylight-saving transition", () => {
        const item = daily({
            startDate: "2026-03-01",
            repeatEvery: 2,
            daysOfWeek: ["sunday"]
        })

        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 3, 1)
            )
        ).toBe(true)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 3, 8)
            )
        ).toBe(false)
        expect(
            dailyService.isScheduledToday(
                item,
                localDate(2026, 3, 15)
            )
        ).toBe(true)
    })
})
