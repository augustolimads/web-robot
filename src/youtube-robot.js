import puppeteer from 'puppeteer';

const browser = await puppeteer.launch({ headless: false })
const page = await browser.newPage()

await page.setViewport({ width: 1280, height: 720 })

// access youtube
await page.goto('https://www.youtube.com/')
console.log('por favor faça login manualmente e pressione Enter no terminal')
await new Promise(resolve => process.stdin.once('data', resolve))
