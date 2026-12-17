import Icon, { IconName } from '@components/Icon';
import type { FunctionComponent } from 'preact';

export const IconSection: FunctionComponent = () => (
	<div class="dev-section">
		<h2>Icon</h2>

		<h3>All icons — {Object.values(IconName).length} names</h3>
		<ul class="dev-icon-grid">
			{Object.values(IconName).map((name) => (
				<li key={name} class="dev-icon-tile">
					<Icon name={name} />
					<code>{name}</code>
				</li>
			))}
		</ul>

		<h3>Scales with font size</h3>
		<div class="dev-row">
			<p>
				<Icon name={IconName.calendar} /> Due 14 March
			</p>
			<p class="dev-icon-large">
				<Icon name={IconName.calendar} /> Due 14 March
			</p>
		</div>
	</div>
);
