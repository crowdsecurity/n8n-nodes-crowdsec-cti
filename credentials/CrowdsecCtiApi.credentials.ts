import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class CrowdsecCtiApi implements ICredentialType {
	name = 'crowdsecCtiApi';
	icon: Icon = 'file:../icons/crowdsecCti.svg';

	displayName = 'Crowdsec CTI API';

	// Link to your community node's README
	documentationUrl = 'https://github.com/crowdsecurity/n8n-nodes-crowdsec-cti?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-api-key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://cti.api.crowdsec.net/v2/',
			url: 'smoke/1.1.1.1',
		},
	};
}
