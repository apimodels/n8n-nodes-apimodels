import type { INodeProperties } from 'n8n-workflow';

export const imageDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['image'],
			},
		},
		options: [
			{
				name: 'Generate',
				value: 'generate',
				action: 'Generate an image',
				description: 'Generate or edit high-resolution images up to 8K RGBA',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/images/generations',
					},
				},
			},
		],
		default: 'generate',
	},
	{
		displayName: 'Model',
		name: 'imageModel',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['image'],
				operation: ['generate'],
			},
		},
		options: [
			{
				name: 'GPT Image 2.6 Flare',
				value: 'gpt-image-2.6-flare',
			},
			{
				name: 'Kling Image 4.0',
				value: 'kling-image-4.0',
			},
			{
				name: 'Nano Banana 3',
				value: 'nano-banana-3',
			},
			{
				name: 'Seedream 5.0 Pro Spicy',
				value: 'seedream-5.0-pro-spicy',
			},
			{
				name: 'Seedream 5.5',
				value: 'seedream-5.5',
			},
			{
				name: 'Z-Image Spicy',
				value: 'z-image-spicy',
			},
		],
		default: 'nano-banana-3',
		description: 'The AI image model used to render the output',
		routing: {
			send: {
				type: 'body',
				property: 'model',
			},
		},
	},
	{
		displayName: 'Prompt',
		name: 'imagePrompt',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['image'],
				operation: ['generate'],
			},
		},
		description: 'Text description of the image to generate or edit',
		routing: {
			send: {
				type: 'body',
				property: 'prompt',
			},
		},
	},
	{
		displayName: 'Resolution',
		name: 'imageResolution',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['image'],
				operation: ['generate'],
			},
		},
		options: [
			{
				name: '1K',
				value: '1K',
			},
			{
				name: '2K',
				value: '2K',
			},
			{
				name: '4K',
				value: '4K',
			},
			{
				name: '8K (Nano Banana 3)',
				value: '8K',
			},
		],
		default: '2K',
		description: 'Target image resolution tier',
		routing: {
			send: {
				type: 'body',
				property: 'resolution',
			},
		},
	},
	{
		displayName: 'Aspect Ratio',
		name: 'imageAspectRatio',
		type: 'options',
		displayOptions: {
			show: {
				resource: ['image'],
				operation: ['generate'],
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
		default: '1:1',
		description: 'Output image aspect ratio',
		routing: {
			send: {
				type: 'body',
				property: 'aspect_ratio',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'imageAdditionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['image'],
				operation: ['generate'],
			},
		},
		options: [
			{
				displayName: 'Mask Image URL',
				name: 'maskUrl',
				type: 'string',
				default: '',
				description: 'Optional binary mask image URL for localized inpainting',
				routing: {
					send: {
						type: 'body',
						property: 'mask_url',
					},
				},
			},
			{
				displayName: 'Reference Image URL',
				name: 'referenceImageUrl',
				type: 'string',
				default: '',
				description: 'Optional source image URL for image-to-image editing or style reference',
				routing: {
					send: {
						type: 'body',
						property: 'image_url',
					},
				},
			},
			{
				displayName: 'Transparent Background',
				name: 'transparentBackground',
				type: 'boolean',
				default: false,
				description: 'Whether to output a native 4-channel RGBA PNG with transparent alpha channel',
				routing: {
					send: {
						type: 'body',
						property: 'transparent_background',
					},
				},
			},
		],
	},
];
