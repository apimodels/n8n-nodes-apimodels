import type { INodeProperties } from 'n8n-workflow';

export const audioDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['audio'],
			},
		},
		options: [
			{
				name: 'Generate Speech',
				value: 'generateSpeech',
				action: 'Generate speech from text',
				description: 'Synthesize natural speech audio from text',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/audio/speech',
					},
				},
			},
		],
		default: 'generateSpeech',
	},
	{
		displayName: 'Model',
		name: 'audioModel',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['audio'],
				operation: ['generateSpeech'],
			},
		},
		options: [
			{
				name: 'MiniMax Speech 02 HD',
				value: 'minimax-speech-02-hd',
			},
			{
				name: 'Seed Audio 1.5',
				value: 'seed-audio-1.5',
			},
			{
				name: 'SparkVoice 1.0',
				value: 'sparkvoice-1.0',
			},
		],
		default: 'sparkvoice-1.0',
		description: 'The speech synthesis model to call',
		routing: {
			send: {
				type: 'body',
				property: 'model',
			},
		},
	},
	{
		displayName: 'Input Text',
		name: 'audioInput',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['audio'],
				operation: ['generateSpeech'],
			},
		},
		description: 'The text transcript to convert into spoken audio',
		routing: {
			send: {
				type: 'body',
				property: 'input',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'audioAdditionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['audio'],
				operation: ['generateSpeech'],
			},
		},
		options: [
			{
				displayName: 'Speed',
				name: 'speed',
				type: 'number',
				typeOptions: {
					minValue: 0.5,
					maxValue: 2,
					numberPrecision: 2,
				},
				default: 1,
				description: 'Playback speed multiplier for synthesized speech',
				routing: {
					send: {
						type: 'body',
						property: 'speed',
					},
				},
			},
			{
				displayName: 'Voice ID',
				name: 'voice',
				type: 'string',
				default: 'alloy',
				description: 'Preset or cloned voice identifier for the selected TTS model',
				routing: {
					send: {
						type: 'body',
						property: 'voice',
					},
				},
			},
		],
	},
];
