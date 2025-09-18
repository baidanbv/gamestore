import {
	useBlockProps,
	InnerBlocks,
	InspectorControls,
	MediaUpload,
	MediaPlaceholder,
} from "@wordpress/block-editor";
import { PanelBody, TextControl } from "@wordpress/components";
import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const { memberLink, memberText, cartLink } = attributes;
	return (
		<>
			<InspectorControls>
				<PanelBody title="Header Links">
					<TextControl
						label="Member Link"
						value={memberLink}
						onChange={(value) => setAttributes({ memberLink: value })}
					/>
					<TextControl
						label="Member Text"
						value={memberText}
						onChange={(value) => setAttributes({ memberText: value })}
					/>
					<TextControl
						label="Cart Link"
						value={cartLink}
						onChange={(value) => setAttributes({ cartLink: value })}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}>
				<div className="inner-header">
					<div className="left-section">
						<InnerBlocks />
					</div>
					<div className="right-section">
						<div className="header-search icon-wrapper">
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
								<path
									d="M22.29 21.66L17.61 16.95C20.97 13.2 20.7 7.44002 16.95 4.05002C13.2 0.660021 7.44002 0.960021 4.05002 4.71002C0.660021 8.46002 0.960021 14.22 4.71002 17.61C8.19002 20.76 13.5 20.76 16.98 17.61L21.69 22.32L22.29 21.66ZM10.83 19.05C6.30002 19.05 2.61002 15.36 2.61002 10.83C2.61002 6.27002 6.30002 2.61002 10.83 2.61002C15.36 2.61002 19.05 6.30002 19.05 10.83C19.05 15.36 15.36 19.05 10.83 19.05Z"
									fill="var(--text-primary)"
									fill-opacity="0.64"
								/>
								<path
									d="M10.8301 3.83984V4.73984C14.1901 4.73984 16.9201 7.46984 16.9201 10.8298H17.8201C17.8201 6.95984 14.7001 3.83984 10.8301 3.83984Z"
									fill="var(--text-primary)"
									fill-opacity="0.64"
								/>
							</svg>
						</div>
						<div className="header-mode-switcher icon-wrapper">
							<svg width="20" height="26" viewBox="0 0 20 26" fill="none">
								<path
									d="M13 19V7"
									stroke="var(--text-primary)"
									stroke-opacity="0.64"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M1 13H4"
									stroke="var(--text-primary)"
									stroke-opacity="0.64"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M4.50977 4.51025L6.63977 6.64025"
									stroke="var(--text-primary)"
									stroke-opacity="0.64"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M13 1V4"
									stroke="var(--text-primary)"
									stroke-opacity="0.64"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M13 25V22"
									stroke="var(--text-primary)"
									stroke-opacity="0.64"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M4.50977 21.4899L6.63977 19.3599"
									stroke="var(--text-primary)"
									stroke-opacity="0.64"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M13 19C16.3137 19 19 16.3137 19 13C19 9.68629 16.3137 7 13 7C9.68629 7 7 9.68629 7 13C7 16.3137 9.68629 19 13 19Z"
									stroke="var(--text-primary)"
									stroke-opacity="0.64"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</div>
						<div className="header-cart-link icon-wrapper">
							<a href={cartLink}>
								<svg width="26" height="20" viewBox="0 0 26 20" fill="none">
									<path
										d="M2.71436 6.57178L4.42864 18.5718H21.5715L23.2858 6.57178"
										stroke="var(--text-primary)"
										stroke-opacity="0.64"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
									<path
										d="M7.85693 8.28585L9.57122 1.42871"
										stroke="var(--text-primary)"
										stroke-opacity="0.64"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
									<path
										d="M18.143 8.28585L16.4287 1.42871"
										stroke="var(--text-primary)"
										stroke-opacity="0.64"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
									<path
										d="M1 6.57178H25"
										stroke="var(--text-primary)"
										stroke-opacity="0.64"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
							</a>
						</div>
						{memberLink && (
							<div className="header-member-link">
								<a href={memberLink}>{memberText}</a>
							</div>
						)}
					</div>
				</div>
			</div>
		</>
	);
}
