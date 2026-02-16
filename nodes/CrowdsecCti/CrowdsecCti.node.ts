import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { smokeDescription } from './resources/smoke';

export class CrowdsecCti implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Crowdsec CTI',
		name: 'crowdsecCti',
		icon: 'file:../../icons/crowdsecCti.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Crowdsec CTI API',
		defaults: {
			name: 'Crowdsec CTI',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'crowdsecCtiApi', required: true }],
		requestDefaults: {
			baseURL: 'https://cti.api.crowdsec.net/v2/',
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
						name: 'Smoke',
						value: 'smoke',
					},
				],
				default: 'smoke',
			},
			...smokeDescription,
		],
	};
}
