import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ApimodelsApi implements ICredentialType {
	name = 'apimodelsApi';

	displayName = 'APIMODELS API';

	icon: Icon = {
		light: 'file:../icons/apimodels.svg',
		dark: 'file:../icons/apimodels.dark.svg',
	};

	documentationUrl = 'https://apimodels.app/docs';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Bearer API key from your APIMODELS dashboard at https://apimodels.app',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://api.apimodels.app',
			description: 'Base URL of the APIMODELS API gateway',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/v1/balance',
			method: 'GET',
		},
	};
}
