# 2026-08-12 — HTTP and Browser Network Tools

## What I built or learned

I learned how the browser communicates with a NestJS API using HTTP.
I learned how to inspect an API request using the Network tab in Chrome DevTools.

## Request/data flow in my own words

The browser sends a GET request to `/api/v1/health`.
The request goes to the NestJS API, where the Controller handles it and uses the Service.
The API then sends an HTTP response back to the browser.

Browser → HTTP request → NestJS Controller → Service → HTTP response → Browser

## Important code or command I can explain

I can explain the `GET /api/v1/health` request.
I also used `npm.cmd run dev:api` to start the API.

## Test or failure case I checked

When the API was running, I received a `304 Not Modified` response with this JSON:

```json
{
  "status": "ok",
  "service": "task-manager-api"
}

I stopped the API and reloaded the page. The request failed with:

net::ERR_CONNECTION_REFUSED

This showed me that a network failure is different from an HTTP 500 error.

Tradeoff/decision

I used the browser Network tab to inspect the real HTTP request and response.
I learned that the Network tab shows the communication between the browser and the API, but it does not show the internal Controller-to-Service call.

What AI suggested and what I verified myself

AI explained the HTTP request path and the difference between a network failure and an HTTP 500 response.

I verified the explanation myself by checking the request in the Network tab, stopping the API, observing ERR_CONNECTION_REFUSED, restarting the API, and confirming that the request worked again.

Remaining question

I want to understand more about how the NestJS Controller communicates with the Service internally.
```
