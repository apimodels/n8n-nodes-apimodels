import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { audioDescription } from './resources/audio';
import { chatDescription } from './resources/chat';
import { imageDescription } from './resources/image';
import { videoDescription } from './resources/video';

export class Apimodels implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'APIMODELS',
		name: 'apimodels',
		icon: {
			light: 'file:../../icons/apimodels.svg',
			dark: 'file:../../icons/apimodels.dark.svg',
		},
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Generate AI videos (Kling 4.5, PixVerse V7, HappyWan, Seedance, Wan Spicy), 8K RGBA images (Nano Banana 3), speech, and chat via APIMODELS',
		defaults: {
			name: 'APIMODELS',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'apimodelsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials.baseUrl}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Account',
						value: 'account',
					},
					{
						name: 'Audio',
						value: 'audio',
					},
					{
						name: 'Chat',
						value: 'chat',
					},
					{
						name: 'Image',
						value: 'image',
					},
					{
						name: 'Video',
						value: 'video',
					},
				],
				default: 'video',
			},
			...videoDescription,
			...imageDescription,
			...audioDescription,
			...chatDescription,
			...accountDescription,
		],
	};
}
