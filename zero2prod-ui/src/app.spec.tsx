import { render } from '@solidjs/testing-library';
import Homepage from './routes/index'

describe("Homepage", () => {
    test("smoke render test", () => {
        const component = render(() => (
            <Homepage />
        ))

        expect(component.getByText("Hello world!")).toBeVisible()
        expect(component.baseElement.querySelector('button')?.innerHTML).toEqual("Clicks: 0")
        expect(component.baseElement.querySelector('p')?.innerHTML).toEqual('Visit <a href=\"https://start.solidjs.com\" target=\"_blank\">start.solidjs.com</a> to learn how to build SolidStart apps.')
    })

    test("Counter increments when button is clicked", () => {
        const component = render(() => (
            <Homepage />
        ))

        const button = component.baseElement.querySelector('button') 
        expect(button?.innerHTML).toEqual("Clicks: 0")
        button?.click()
        expect(button?.innerHTML).toEqual("Clicks: 1")
    })
})