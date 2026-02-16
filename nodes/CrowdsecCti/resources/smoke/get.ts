import type { INodeProperties } from 'n8n-workflow';

const getSearchResponseItemCount = (body: unknown): number => {
	if (Array.isArray(body)) {
		return body.length;
	}

	if (body === null || body === undefined || typeof body !== 'object') {
		return 0;
	}

	const bodyRecord = body as Record<string, unknown>;
	const arrayKeys = ['items', 'results', 'hits', 'data'];

	for (const key of arrayKeys) {
		const value = bodyRecord[key];
		if (Array.isArray(value)) {
			return value.length;
		}
	}

	const objectData = bodyRecord.data;
	if (objectData && typeof objectData === 'object' && !Array.isArray(objectData)) {
		return Object.keys(objectData as Record<string, unknown>).length;
	}

	return 0;
};

export const smokeGetDescription: INodeProperties[] = [
	{
		displayName: 'IP Address',
		name: 'ip',
		type: 'string',
		required: true,
		default: '',
		placeholder: '1.1.1.1',
		description: 'IPv4 or IPv6 address to query',
		displayOptions: {
			show: {
				resource: ['smoke'],
				operation: ['get'],
			},
		},
	},
];

export const smokeGetManyDescription: INodeProperties[] = [
	{
		displayName: 'IP Addresses',
		name: 'ips',
		type: 'string',
		required: true,
		default: '',
		placeholder: '1.1.1.1,8.8.8.8',
		description: 'Comma-separated list of IPv4 or IPv6 addresses to query',
		displayOptions: {
			show: {
				resource: ['smoke'],
				operation: ['getMany'],
			},
		},
	},
];

export const smokeSearchDescription: INodeProperties[] = [
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		description: 'Lucene-style query used to search IP intelligence data. Refer to this documentation for syntax and supported fields: https://docs.crowdsec.net/u/cti_api/search_queries .',
		displayOptions: {
			show: {
				resource: ['smoke'],
				operation: ['search'],
			},
		},
		routing: {
			send: {
				type: 'query',
				property: 'query',
			},
		},
	},
	{
		displayName: 'Since',
		name: 'since',
		type: 'string',
		required: true,
		default: '',
		placeholder: '1h',
		description: 'Duration window (for example, 1h) for recently updated IP information',
		displayOptions: {
			show: {
				resource: ['smoke'],
				operation: ['search'],
			},
		},
		routing: {
			send: {
				type: 'query',
				property: 'since',
			},
		},
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: {
			show: {
				resource: ['smoke'],
				operation: ['search'],
			},
		},
		routing: {
			send: {
				paginate: '={{ $value }}',
			},
			operations: {
				pagination: {
					type: 'generic',
					properties: {
						continue: `={{ (() => {
							const currentPage = Number($request.qs.page ?? 1);
							const pageSize = Number($request.qs.limit ?? 50);
							const body = $response.body && typeof $response.body === 'object' ? $response.body : {};
							const totalPages = Number(body?.pages ?? body?.total_pages ?? body?.page_count ?? body?.last_page ?? body?.nb_pages ?? 0);

							if (Number.isFinite(totalPages) && totalPages > 0) {
								return currentPage < totalPages;
							}

							const itemCount = (${getSearchResponseItemCount.toString()})($response.body);
							return itemCount > 0 && itemCount >= pageSize;
						})() }}`,
						request: {
							qs: {
								query: '={{ $request.qs.query }}',
								since: '={{ $request.qs.since }}',
								page: '={{ Number($request.qs.page ?? 1) + 1 }}',
								limit: '={{ Number($request.qs.limit ?? 50) }}',
							},
						},
					},
				},
			},
		},
	},
	{
		displayName: 'Page',
		name: 'page',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 1,
		description: 'Page number to fetch',
		displayOptions: {
			show: {
				resource: ['smoke'],
				operation: ['search'],
			},
		},
		routing: {
			send: {
				type: 'query',
				property: 'page',
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
		},
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: {
				resource: ['smoke'],
				operation: ['search'],
			},
		},
		routing: {
			send: {
				type: 'query',
				property: 'limit',
			},
		},
	},
];
