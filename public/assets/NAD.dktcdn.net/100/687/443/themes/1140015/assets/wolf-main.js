document.addEventListener('DOMContentLoaded', function() {
	const header = document.querySelector('.wolf-header');
	const openButton = document.querySelector('.wolf-category-mobile-button');
	const iconUse = openButton ? openButton.querySelector('use') : null;
	const mobileMenu = document.getElementById('mobileMenu');
	const backdrop = document.getElementById('menuBackdrop');

	if (openButton && mobileMenu && backdrop && iconUse) {
        const toggleMenu = () => {
            const isActive = mobileMenu.classList.contains('is-active');

            if (isActive) {
                mobileMenu.classList.remove('is-active');
                backdrop.classList.remove('is-active');
                document.body.style.overflow = '';

                iconUse.setAttribute('xlink:href', '#icon-category');
                iconUse.setAttribute('href', '#icon-category');
                setTimeout(() => {
                    if (!mobileMenu.classList.contains('is-active')) {
                        mobileMenu.style.removeProperty('top');
                        mobileMenu.style.removeProperty('height');
                        backdrop.style.removeProperty('top');
                        backdrop.style.removeProperty('height');
                    }
                }, 300);
            } else {
                const sPopup = document.getElementById('search-popup');
                const sBackdrop = document.getElementById('search-backdrop');
                if (sPopup && sPopup.classList.contains('show')) {
                    sPopup.classList.remove('show');
                    if (sBackdrop) sBackdrop.classList.remove('show');
                }
                const headerBottom = header.getBoundingClientRect().bottom;
                const topPosition = headerBottom > 0 ? headerBottom : 0;

                mobileMenu.style.setProperty('top', topPosition + 'px', 'important');
                mobileMenu.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');

                backdrop.style.setProperty('top', topPosition + 'px', 'important');
                backdrop.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');

                mobileMenu.classList.add('is-active');
                backdrop.classList.add('is-active');
                document.body.style.overflow = 'hidden'; 

                iconUse.setAttribute('xlink:href', '#icon-close');
                iconUse.setAttribute('href', '#icon-close');
            }
        };

        openButton.addEventListener('click', toggleMenu);
        backdrop.addEventListener('click', toggleMenu);
        const listItemsHasSubmenu = mobileMenu.querySelectorAll('.nav-has-sub-menu, .nav-second-menu-has-sub');
        listItemsHasSubmenu.forEach(li => {
            const anchor = li.querySelector(':scope > a');
            const icon = anchor ? anchor.querySelector('.icon') : null;
            const submenu = li.querySelector(':scope > ul, :scope > .wolf-mega-content');

            if (icon && submenu) {
                icon.addEventListener('click', function(e) {
                    if (window.innerWidth < 992) {
                        e.preventDefault();
                        e.stopPropagation();
                        anchor.classList.toggle('is-open');
                        submenu.classList.toggle('submenu-is-active');
                    }
                });
            }
        });
        const megaHeaderLinks = mobileMenu.querySelectorAll('.mega-header-link');
        megaHeaderLinks.forEach(block => {
            const titleAnchor = block.querySelector('.wolf-mega-title');
            const icon = titleAnchor ? titleAnchor.querySelector('.icon') : null; 
            const subList = block.querySelector('.level1-wrapper');

            if (icon && subList) {
                icon.addEventListener('click', function(e) {
                    if (window.innerWidth < 992) {
                        e.preventDefault(); 
                        e.stopPropagation();
                        titleAnchor.classList.toggle('is-open');
                        subList.parentElement.classList.toggle('submenu-is-active');
                    }
                });
            }
        });
        window.addEventListener('resize', function() {
            if (mobileMenu.classList.contains('is-active')) {
                if (window.innerWidth >= 992) {
                    mobileMenu.classList.remove('is-active');
                    backdrop.classList.remove('is-active');
                    document.body.style.overflow = '';
                    iconUse.setAttribute('xlink:href', '#icon-category');
                    iconUse.setAttribute('href', '#icon-category');
                    mobileMenu.style.removeProperty('top');
                    mobileMenu.style.removeProperty('height');
                    backdrop.style.removeProperty('top');
                    backdrop.style.removeProperty('height');
                } else {
                    const headerBottom = header.getBoundingClientRect().bottom;
                    const topPosition = headerBottom > 0 ? headerBottom : 0;
                    mobileMenu.style.setProperty('top', topPosition + 'px', 'important');
                    mobileMenu.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');
                    backdrop.style.setProperty('top', topPosition + 'px', 'important');
                    backdrop.style.setProperty('height', `calc(100vh - ${topPosition}px)`, 'important');
                }
            }
        });
    }
	const navContainer = document.querySelector('.wolf-bottom-header-content');
	if (!navContainer) return;
	const scrollContainer = navContainer.querySelector('.scroll-container');
	const secondNav = navContainer.querySelector('.second-nav');
	const arrows = navContainer.querySelector('.wolf-navigation-arrows');
	const prevBtn = arrows ? arrows.querySelector('.prev') : null;
	const nextBtn = arrows ? arrows.querySelector('.next') : null;
	
	if (!scrollContainer || !secondNav || !arrows || !prevBtn || !nextBtn) return;
    
	let marginLeft = 0;
	const scrollAmount = 290;
	
    const getMaxMargin = () => {
		const containerWidth = scrollContainer.clientWidth;
		const navWidth = secondNav.scrollWidth;
		if (navWidth <= containerWidth) return 0;
		return containerWidth - navWidth;
	};
	
    const updateButtonState = () => {
		const maxMargin = getMaxMargin();
		const hasOverflow = maxMargin < 0;
		prevBtn.disabled = marginLeft >= 0;
		nextBtn.disabled = marginLeft <= maxMargin;
		arrows.classList.toggle('active', hasOverflow);
	};
	
    const applyStyles = () => {
		secondNav.style.cssText = `margin-left: ${marginLeft}px; justify-content: start !important;`;
		updateButtonState();
	};
	
    nextBtn.addEventListener('click', function() {
		const maxMargin = getMaxMargin();
		marginLeft = Math.max(maxMargin, marginLeft - scrollAmount);
		applyStyles();
	});
	
    prevBtn.addEventListener('click', function() {
		marginLeft = Math.min(0, marginLeft + scrollAmount);
		applyStyles();
	});
	
    const handleResize = () => {
		const maxMargin = getMaxMargin();
		if (maxMargin === 0) {
			marginLeft = 0;
            secondNav.style.removeProperty('margin-left');
            secondNav.style.removeProperty('justify-content');
		} else if (marginLeft < maxMargin) {
			marginLeft = maxMargin;
            applyStyles();
		} else {
            applyStyles();
        }
        updateButtonState();
	};
	
    if ('ResizeObserver' in window) {
		new ResizeObserver(handleResize).observe(scrollContainer);
	} else {
		window.addEventListener('resize', handleResize);
	}
	handleResize(); 
});
/*Tìm kiếm thông minh*/
document.addEventListener('DOMContentLoaded', function() {
	const searchInput = document.getElementById('searchInputHeader');
	const smartSearchWrapper = document.getElementById('smartSearchWrapper');
	const closeSmartSearchBtn = document.getElementById('closeSmartSearch');
	const searchBackdrop = document.getElementById('smartSearchBackdrop');
	
	const defaultBlock = document.getElementById('defaultSearchBlock');
	const resultsBlock = document.getElementById('searchResultsBlock');
	const searchKeywordSpan = document.getElementById('searchKeyword');

	if(!searchInput || !smartSearchWrapper) return;

	const openSmartSearch = () => {
		smartSearchWrapper.classList.remove('d-none');
		searchBackdrop.classList.remove('d-none');
		
		setTimeout(() => {
			smartSearchWrapper.classList.add('is-active');
			searchBackdrop.classList.add('is-active');
		}, 10);
		
		renderSearchHistory();
	};

	const closeSmartSearch = () => {
		smartSearchWrapper.classList.remove('is-active');
		searchBackdrop.classList.remove('is-active');
		
		setTimeout(() => {
			smartSearchWrapper.classList.add('d-none');
			searchBackdrop.classList.add('d-none');
		}, 300);
	};

	searchInput.addEventListener('focus', openSmartSearch);
	searchInput.addEventListener('click', openSmartSearch);
	closeSmartSearchBtn.addEventListener('click', closeSmartSearch);
	searchBackdrop.addEventListener('click', closeSmartSearch);
	const historyKey = 'wolf_search_history';

	const getHistory = () => JSON.parse(localStorage.getItem(historyKey) || '[]');
	const saveHistory = (arr) => localStorage.setItem(historyKey, JSON.stringify(arr));

	const renderSearchHistory = () => {
		const list = document.getElementById('searchHistoryList');
		const clearBtn = document.getElementById('clearSearchHistory');
		const histories = getHistory();
		list.innerHTML = '';

		if (histories.length === 0) {
			list.innerHTML = '<li class="text-muted small p-2">Chưa có lịch sử tìm kiếm.</li>';
			if (clearBtn) clearBtn.classList.add('d-none');
			return;
		}
		if (clearBtn) clearBtn.classList.remove('d-none');

		histories.forEach(item => {
			const li = document.createElement('li');
			li.className = 'history-item d-flex align-items-center justify-content-between p-2 rounded-2';
			li.innerHTML = `
				<a href="/search?query=${encodeURIComponent(item)}" class="text-dark text-decoration-none d-flex align-items-center gap-2 flex-grow-1">
					<svg width="20" height="20"><use xlink:href="#icon-search-recent"></use></svg>
					${item}
				</a>
				<button class="btn p-0 text-muted btn-remove-history" data-keyword="${item}">
					<svg width="20" height="20"><use xlink:href="#icon-close" /></svg>
				</button>
			`;
			list.appendChild(li);
		});

		list.querySelectorAll('.btn-remove-history').forEach(btn => {
			btn.addEventListener('click', function(e) {
				e.preventDefault();
				const kw = this.getAttribute('data-keyword');
				let arr = getHistory();
				arr = arr.filter(k => k !== kw);
				saveHistory(arr);
				renderSearchHistory();
			});
		});
	};

	document.getElementById('clearSearchHistory').addEventListener('click', () => {
		localStorage.removeItem(historyKey);
		renderSearchHistory();
	});

	const searchForm = searchInput.closest('form');
	
	if (searchForm) {
		searchForm.addEventListener('submit', function() {
			const kw = searchInput.value.trim();
			if (kw !== '') {
				let arr = getHistory();
				arr = arr.filter(k => k !== kw);
				arr.unshift(kw);
				if (arr.length > 5) arr.pop();
				saveHistory(arr);
			}
		});
	} else {
		searchInput.addEventListener('keypress', function(e) {
			if (e.key === 'Enter') {
				const kw = searchInput.value.trim();
				if (kw !== '') {
					let arr = getHistory();
					arr = arr.filter(k => k !== kw);
					arr.unshift(kw);
					if (arr.length > 5) arr.pop();
					saveHistory(arr);
					window.location.href = `/search?query=${encodeURIComponent(kw)}`;
				}
			}
		});
	}

	let typingTimer;
	const doneTypingInterval = 500;

	searchInput.addEventListener('input', function() {
		clearTimeout(typingTimer);
		const keyword = this.value.trim();

		if (keyword.length > 0) {
			defaultBlock.classList.add('d-none');
			resultsBlock.classList.remove('d-none');
			searchKeywordSpan.textContent = keyword;

			document.getElementById('viewAllProducts').href = `/search?q=${encodeURIComponent(keyword)}&type=product`;
			document.getElementById('viewAllArticles').href = `/search?q=${encodeURIComponent(keyword)}&type=article`;

			document.getElementById('ajaxProductResults').innerHTML = '<div class="col-12 py-4 text-center text-muted"><span class="spinner-border spinner-border-sm me-2"></span>Đang tìm kiếm...</div>';
			document.getElementById('ajaxArticleResults').innerHTML = '<div class="py-4 text-center text-muted"><span class="spinner-border spinner-border-sm me-2"></span>Đang tìm kiếm...</div>';
			
			document.getElementById('productCount').textContent = '0';
			document.getElementById('articleCount').textContent = '0';

			typingTimer = setTimeout(() => {
				
				fetch(`/search?q=${encodeURIComponent(keyword)}&type=product,article&view=json`)
				.then(response => response.text())
				.then(html => {
					const parser = new DOMParser();
					const doc = parser.parseFromString(html, 'text/html');
					
					const pCount = doc.getElementById('meta-product-count')?.textContent || '0';
					const pWrap = document.getElementById('ajaxProductResults');
					if (parseInt(pCount) > 0) {
						pWrap.innerHTML = doc.getElementById('template-search-products').innerHTML;
					} else {
						pWrap.innerHTML = '<div class="col-12 py-3"><div class="text-muted small">Không tìm thấy sản phẩm phù hợp.</div></div>';
					}
					document.getElementById('productCount').textContent = pCount;

					const aCount = doc.getElementById('meta-article-count')?.textContent || '0';
					const aWrap = document.getElementById('ajaxArticleResults');
					if (parseInt(aCount) > 0) {
						aWrap.innerHTML = doc.getElementById('template-search-articles').innerHTML;
					} else {
						aWrap.innerHTML = '<div class="text-muted small py-3">Không tìm thấy bài viết phù hợp.</div>';
					}
					document.getElementById('articleCount').textContent = aCount;

				})
				.catch(err => {
					console.error("Lỗi fetch tìm kiếm: ", err);
					document.getElementById('ajaxProductResults').innerHTML = '<div class="col-12 py-3 text-danger small">Có lỗi xảy ra khi kết nối.</div>';
					document.getElementById('ajaxArticleResults').innerHTML = '<div class="py-3 text-danger small">Lỗi kết nối.</div>';
				});

			}, doneTypingInterval);

		} else {
			defaultBlock.classList.remove('d-none');
			resultsBlock.classList.add('d-none');
			renderSearchHistory();
		}
	});
});
/*End Tìm kiếm thông minh*/
function initSwatchImageSwitcher(scope = document) {
	scope.querySelectorAll(".wolf-product-item-card").forEach(function(item) {
		const mainImg = item.querySelector(".wolf-product-main-image img");
		const swatches = item.querySelectorAll(".swatch-mixed");
		swatches.forEach(function(swatch) {
			swatch.addEventListener("click", function(e) {
				const newImgUrl = this.getAttribute("data-variant-image");
				if (newImgUrl && mainImg) {
					mainImg.setAttribute("src", newImgUrl);
				}
				swatches.forEach(el => el.classList.remove("active"));
				this.classList.add("active");
			});
		});
	});
}
document.addEventListener("DOMContentLoaded", function() {
	initSwatchImageSwitcher();
});
function wolf_convertVietnamese(str) {
	str = str.toLowerCase();
	const vietnameseMap = {
		'à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ': 'a',
		'è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ': 'e',
		'ì|í|ị|ỉ|ĩ': 'i',
		'ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ': 'o',
		'ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ': 'u',
		'ỳ|ý|ỵ|ỷ|ỹ': 'y',
		'đ': 'd'
	};
	for (const [pattern, replacement] of Object.entries(vietnameseMap)) {
		str = str.replace(new RegExp(pattern, 'g'), replacement);
	}
	str = str.replace(/[^a-z0-9-]/g, '-');
	str = str.replace(/-+/g, '-');
	str = str.replace(/^-+|-+$/g, '');
	return str;
}
window.wolf_convertVietnamese = wolf_convertVietnamese;
document.addEventListener('DOMContentLoaded', function() {
	const skeletonContainers = document.querySelectorAll('.skeleton-image-container');
	skeletonContainers.forEach(container => {
		const image = container.querySelector('img');
		if (!image) return;
		function imageLoaded() {
			container.classList.add('image-is-loaded');
		}
		if (image.complete) {
			imageLoaded();
		} else {
			image.addEventListener('load', imageLoaded);
		}
	});
});