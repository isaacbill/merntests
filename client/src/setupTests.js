// jest-dom matchers
require('@testing-library/jest-dom');

// Node polyfills
const { TextEncoder, TextDecoder } = require('util');
const fetch = require('node-fetch'); // v2 (CJS)
const { Response, Request, Headers } = fetch;
const { TransformStream, ReadableStream, WritableStream } = require('web-streams-polyfill/ponyfill');

// Make them globally available
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
global.fetch = fetch;
global.Response = Response;
global.Request = Request;
global.Headers = Headers;
global.TransformStream = TransformStream;
global.ReadableStream = ReadableStream;
global.WritableStream = WritableStream;

// MSW server
const { server } = require('./mocks/server');

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
