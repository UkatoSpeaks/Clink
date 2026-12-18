<script lang="ts">
	const posts = [
		{ title: 'How I scan film at home', platform: 'YouTube', orders: 41, revenue: 812 },
		{ title: 'Golden hour in Alfama', platform: 'Instagram', orders: 28, revenue: 604 },
		{ title: 'One roll, five presets', platform: 'TikTok', orders: 19, revenue: 486 },
		{ title: 'Signing the new prints', platform: 'Instagram', orders: 8, revenue: 282 }
	];

	const days = [
		{ day: 'Mon', revenue: 48 },
		{ day: 'Tue', revenue: 62 },
		{ day: 'Wed', revenue: 55 },
		{ day: 'Thu', revenue: 184 },
		{ day: 'Fri', revenue: 96 },
		{ day: 'Sat', revenue: 78 },
		{ day: 'Sun', revenue: 66 }
	];
	const best = days.reduce((a, b) => (b.revenue > a.revenue ? b : a));
</script>

<div class="w-full max-w-[540px] min-w-0 rounded-card bg-surface p-5 sm:p-6">
	<h3 class="font-grotesk text-lg font-semibold tracking-tight">Revenue by post</h3>
	<div class="mt-3 overflow-x-auto">
		<table class="w-full min-w-[420px] text-left text-sm">
			<thead class="text-[13px] text-muted">
				<tr class="border-b border-line">
					<th scope="col" class="py-2 pr-4 font-medium">Post</th>
					<th scope="col" class="py-2 pr-4 font-medium">Platform</th>
					<th scope="col" class="py-2 pr-4 text-right font-medium">Orders</th>
					<th scope="col" class="py-2 text-right font-medium">Revenue</th>
				</tr>
			</thead>
			<tbody class="tabular-nums">
				{#each posts as { title, platform, orders, revenue } (title)}
					<tr class="border-b border-divider">
						<th scope="row" class="py-3 pr-4 font-medium">{title}</th>
						<td class="py-3 pr-4 text-secondary">{platform}</td>
						<td class="py-3 pr-4 text-right">{orders}</td>
						<td class="py-3 text-right font-medium">${revenue}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<div
		role="img"
		aria-label="Revenue for the last 7 days. {best.day} was the best day with ${best.revenue}."
		class="mt-6"
	>
		<p class="text-[13px] text-muted">Last 7 days</p>
		<div class="mt-2 flex h-32 items-end gap-2">
			{#each days as { day, revenue } (day)}
				<div class="flex h-full flex-1 flex-col justify-end gap-1.5 text-center text-xs">
					{#if day === best.day}<span class="font-medium">${revenue}</span>{/if}
					<!-- 70% leaves room for the value and the day label. -->
					<div
						class={['rounded-t', day === best.day ? 'bg-stamp' : 'bg-counter']}
						style:height="{(revenue / best.revenue) * 70}%"
					></div>
					<span class="text-muted">{day}</span>
				</div>
			{/each}
		</div>
	</div>
</div>
