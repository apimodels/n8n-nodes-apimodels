import type { INodeProperties } from 'n8n-workflow';

export const chatDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['chat'],
			},
		},
		options: [
			{
				name: 'Create Completion',
				value: 'createCompletion',
				action: 'Create a chat completion',
				description: 'Generate a text or storyboard response from an OpenAI-compatible chat model',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/chat/completions',
					},
				},
			},
		],
		default: 'createCompletion',
	},
	{
		displayName: 'Model ID',
		name: 'chatModel',
		type: 'string',
		required: true,
		default: 'gpt-5.4-mini',
		displayOptions: {
			show: {
				resource: ['chat'],
				operation: ['createCompletion'],
			},
		},
		description: 'Model identifier from the APIMODELS catalog (for example gpt-5.4-mini or gemini-3-flash)',
		routing: {
			send: {
				type: 'body',
				property: 'model',
			},
		},
	},
	{
		displayName: 'User Prompt',
		name: 'userPrompt',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['chat'],
				operation: ['createCompletion'],
			},
		},
		description: 'The user message sent to the language model',
		routing: {
			send: {
				type: 'body',
				property: 'messages',
				value:
					'={{ $parameter.chatAdditionalFields?.systemPrompt ? [{ role: "system", content: $parameter.chatAdditionalFields.systemPrompt }, { role: "user", content: $value }] : [{ role: "user", content: $value }] }}',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'chatAdditionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['chat'],
				operation: ['createCompletion'],
			},
		},
		options: [
			{
				displayName: 'Max Tokens',
				name: 'maxTokens',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 1024,
				description: 'Maximum number of tokens to generate in the completion',
				routing: {
					send: {
						type: 'body',
						property: 'max_tokens',
					},
				},
			},
			{
				displayName: 'System Prompt',
				name: 'systemPrompt',
				type: 'string',
				typeOptions: {
					rows: 3,
				},
				default: '',
				description: 'Optional system instruction prepended before the user message',
			},
			{
				displayName: 'Temperature',
				name: 'temperature',
				type: 'number',
				typeOptions: {
					minValue: 0,
					maxValue: 2,
					numberPrecision: 2,
				},
				default: 0.7,
				description: 'Sampling temperature between 0 and 2',
				routing: {
					send: {
						type: 'body',
						property: 'temperature',
					},
				},
			},
		],
	},
];
