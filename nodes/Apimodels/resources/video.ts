import type { INodeProperties } from 'n8n-workflow';

export const videoDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['video'],
			},
		},
		options: [
			{
				name: 'Create Generation',
				value: 'create',
				action: 'Create a video generation task',
				description: 'Submit an asynchronous AI video generation job',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/video/generations',
					},
				},
			},
			{
				name: 'Get Task Status',
				value: 'getStatus',
				action: 'Get a video task status',
				description: 'Retrieve the current status and output MP4 URL of a video generation job',
				routing: {
					request: {
						method: 'GET',
						url: '/v1/video/generations',
					},
				},
			},
			{
				name: 'Upgrade Kling 4.5 Draft',
				value: 'upgradeDraft',
				action: 'Upgrade a draft video to 1080p',
				description: 'Promote a 480p Kling 4.5 draft task to a frame-locked 1080p master video',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/video/generations',
						body: {
							model: 'kling-4.5',
							resolution: '1080p',
						},
					},
				},
			},
		],
		default: 'create',
	},
	{
		displayName: 'Model',
		name: 'videoModel',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['create'],
			},
		},
		options: [
			{
				name: 'HappyWan (Wan 4.0)',
				value: 'happywan',
			},
			{
				name: 'HappyWan Prime',
				value: 'happywan-prime',
			},
			{
				name: 'Kling 4.5',
				value: 'kling-4.5',
			},
			{
				name: 'MiniMax H3 Lite',
				value: 'minimax-h3-lite',
			},
			{
				name: 'PixVerse V7',
				value: 'pixverse-v7',
			},
			{
				name: 'Seedance 2.5',
				value: 'seedance-2.5',
			},
			{
				name: 'Seedance 2.5 Flash',
				value: 'seedance-2.5-flash',
			},
			{
				name: 'Veo 3.1 Lite',
				value: 'veo-3.1-lite',
			},
			{
				name: 'Wan 2.2 I2V Spicy',
				value: 'wan-2.2-i2v-spicy',
			},
			{
				name: 'Wan 3.0 Spicy',
				value: 'wan-3.0-spicy',
			},
		],
		default: 'kling-4.5',
		description: 'The AI video model used to generate the clip',
		routing: {
			send: {
				type: 'body',
				property: 'model',
			},
		},
	},
	{
		displayName: 'Prompt',
		name: 'videoPrompt',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['create'],
			},
		},
		description: 'Text prompt describing camera motion, scene action, lighting, and audio cues',
		routing: {
			send: {
				type: 'body',
				property: 'prompt',
			},
		},
	},
	{
		displayName: 'Duration (Seconds)',
		name: 'duration',
		type: 'number',
		typeOptions: {
			minValue: 2,
			maxValue: 60,
		},
		default: 5,
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['create'],
			},
		},
		description: 'Target video duration in seconds (for example 3-45s on Kling 4.5 or 3-60s on PixVerse V7)',
		routing: {
			send: {
				type: 'body',
				property: 'duration',
			},
		},
	},
	{
		displayName: 'Resolution',
		name: 'videoResolution',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['create'],
			},
		},
		options: [
			{
				name: '1080p',
				value: '1080p',
			},
			{
				name: '2K',
				value: '2k',
			},
			{
				name: '480p',
				value: '480p',
			},
			{
				name: '720p',
				value: '720p',
			},
			{
				name: '768p',
				value: '768p',
			},
		],
		default: '720p',
		description: 'Output video resolution tier',
		routing: {
			send: {
				type: 'body',
				property: 'resolution',
			},
		},
	},
	{
		displayName: 'Aspect Ratio',
		name: 'videoAspectRatio',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['create'],
			},
		},
		options: [
			{
				name: '1:1',
				value: '1:1',
			},
			{
				name: '16:9',
				value: '16:9',
			},
			{
				name: '21:9',
				value: '21:9',
			},
			{
				name: '3:4',
				value: '3:4',
			},
			{
				name: '4:3',
				value: '4:3',
			},
			{
				name: '9:16',
				value: '9:16',
			},
		],
		default: '16:9',
		description: 'Target video aspect ratio',
		routing: {
			send: {
				type: 'body',
				property: 'aspect_ratio',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'videoAdditionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Callback URL',
				name: 'callBackUrl',
				type: 'string',
				default: '',
				description: 'Optional HTTPS webhook URL notified when the asynchronous job completes',
				routing: {
					send: {
						type: 'body',
						property: 'callBackUrl',
					},
				},
			},
			{
				displayName: 'First Frame Image URL',
				name: 'imageUrl',
				type: 'string',
				default: '',
				description: 'Public HTTPS URL of an image to use as the starting frame for image-to-video',
				routing: {
					send: {
						type: 'body',
						property: 'image_url',
					},
				},
			},
			{
				displayName: 'Generate Native Audio',
				name: 'audio',
				type: 'boolean',
				default: true,
				description: 'Whether to synthesize synchronized dialogue, foley, and ambient audio',
				routing: {
					send: {
						type: 'body',
						property: 'audio',
					},
				},
			},
			{
				displayName: 'Last Frame Image URL',
				name: 'tailImageUrl',
				type: 'string',
				default: '',
				description: 'Public HTTPS URL of an ending keyframe image for first-to-last frame interpolation',
				routing: {
					send: {
						type: 'body',
						property: 'tail_image_url',
					},
				},
			},
			{
				displayName: 'Reference Image URLs (Comma-Separated)',
				name: 'referenceImageUrls',
				type: 'string',
				default: '',
				description: 'Comma-separated HTTPS image URLs for multi-subject @image1/@image2 reference models',
				routing: {
					send: {
						type: 'body',
						property: 'reference_image_urls',
						value: '={{$value.split(",").map((u) => u.trim()).filter(Boolean)}}',
					},
				},
			},
		],
	},
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['getStatus'],
			},
		},
		description: 'The taskId returned by a previous Create Generation request',
		routing: {
			send: {
				type: 'query',
				property: 'task_id',
			},
		},
	},
	{
		displayName: 'Draft Task ID',
		name: 'draftTaskId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['video'],
				operation: ['upgradeDraft'],
			},
		},
		description: 'The 480p Kling 4.5 taskId (within 14 days) to promote to a frame-locked 1080p master',
		routing: {
			send: {
				type: 'body',
				property: 'draft_task_id',
			},
		},
	},
];
