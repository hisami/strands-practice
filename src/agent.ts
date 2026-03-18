import { Agent, BedrockModel, tool } from "@strands-agents/sdk";
import { z } from "zod";

const weatherTool = tool({
	name: "get_weather",
	description: "Get the current weather for a specific location.",
	inputSchema: z.object({
		location: z
			.string()
			.describe("The city and state, e.g., San Francisco, CA"),
	}),
	callback: (input) => {
		const fakeWeatherData = {
			temperature: "72°F",
			conditions: "sunny",
		};

		return `The weather in ${input.location} is ${fakeWeatherData.temperature} and ${fakeWeatherData.conditions}.`;
	},
});

const model = new BedrockModel();
const agent = new Agent({
	systemPrompt:
		"あなたは、get_weather ツールを使って天気情報を提供する役立つアシスタントです。ツールを実行した場合は、常にユーザーに知らせてください。全ての応答を日本語で行ってください。",
	model,
	tools: [weatherTool],
});

Bun.serve({
	port: 8080,
	routes: {
		"/ping": {
			GET: () => new Response("OK", { status: 200 }),
		},
		"/invocations": {
			POST: async (req) => {
				const bodySchema = z.object({
					inputText: z.string().optional(),
					prompt: z.string().optional(),
				});
				const body = bodySchema.parse(await req.json());
				const prompt: string = body.inputText ?? body.prompt ?? "";

				const result = await agent.invoke(prompt);

				return Response.json({
					output: result.toString(),
					stopReason: result.stopReason,
				});
			},
		},
	},
});

console.log("AgentCore server is running on port 8080");
