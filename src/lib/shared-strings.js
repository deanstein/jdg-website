export const sharedStyles = {
	overlayColorDarkRgba: 'rgba(50, 50, 50, 0.8)'
};

export const sharedUrls = {
	websiteIconSrc:
		'https://res.cloudinary.com/jdg-main/image/upload/v1798242017/jdg-website/G3D-logo.png',
	websiteIconSrcDark:
		'https://res.cloudinary.com/jdg-main/image/upload/v1798242017/jdg-website/G3D-logo-dark.png'
};

export const pageMeta = {
	get titleTemplate() {
		return '%s | ' + this.home.title;
	},
	home: {
		title: 'The Work of Joshua Dean Goldstein',
		description: 'Architecture, software, and products created by Joshua Dean Goldstein.'
	},
	arch: {
		random_school: {
			url: '/architecture/random-school'
		}
	},
	exp: {
		fms_campus: {
			title: 'Campus Village Adaptive Reuse',
			description: 'Micro mixed-use transforms a former school',
			url: '/architectural-experiments/fms-campus'
		}
	},
	ind: {
		pivot_chair: {
			title: 'Pivot Chair',
			description: 'Adjustible, flexible, comfortable',
			url: '/industrial-design/pivot-chair'
		}
	},
	hst: {
		flood_middle_school: {
			title: 'Flood Middle School',
			description: 'Uncovering history beneath layers of brick',
			url: '/architectural-history/flood-middle-school'
		}
	}
};
