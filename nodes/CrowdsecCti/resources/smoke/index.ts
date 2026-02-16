import type { INodeProperties } from 'n8n-workflow';
import { smokeGetDescription, smokeGetManyDescription, smokeSearchDescription } from './get';

const showOnlyForSmoke = {
	resource: ['smoke'],
};

export const smokeDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForSmoke,
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get IP reputation',
				description: 'Get reputation information about an IP address',
				routing: {
					request: {
						method: 'GET',
						url: '=smoke/{{$parameter.ip}}',
					},
				},
			},
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get many IP reputations',
				description: 'Get reputation information for multiple IP addresses',
				routing: {
					request: {
						method: 'GET',
						url: 'smoke',
						qs: {
							ips: '={{$parameter.ips}}',
						},
					},
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Query IP reputation data',
				description: 'Search IP intelligence data using a lucene-style query',
				routing: {
					request: {
						method: 'GET',
						url: 'smoke/search',
					},
				},
			},
		],
		default: 'get',
	},
	...smokeGetDescription,
	...smokeGetManyDescription,
	...smokeSearchDescription,
];
