
# Testing Documentation – Travel Explorer

## Test Cases

| ID | Scenario | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Home page loading | Open the website. | Home page should load successfully. | Home page loaded successfully. | Pass |
| TC02 | Navigation | Click Home, Explore, Favourites and Contact links. | Each link should open the correct page. | All navigation links opened the correct pages. | Pass |
| TC03 | Country data loading | Open the Explore page. | Country cards should display with country details. | Country cards loaded successfully with country details. | Pass |
| TC04 | Country images | Check the images on country cards. | Tourist attraction images should display correctly. | Tourist attraction images displayed successfully. | Pass |
| TC05 | Country search | Search for India. | Matching country should be displayed. | Searching for India displayed the matching country. | Pass |
| TC06 | No search results | Search for an unavailable country name. | A no-results message should be displayed. | No-results message was displayed. | Pass |
| TC07 | Region filter | Select a region from the filter. | Countries from the selected region should be displayed. | Countries from the selected region were displayed. | Pass |
| TC08 | Add to favourites | Click the favourite button on a country card. | Selected country should be added to Favourites. | Selected country was added to Favourites. | Pass |
| TC09 | Remove from favourites | Remove a saved country from Favourites. | Country should be removed from the list. | Saved country was removed successfully. | Pass |
| TC10 | LocalStorage persistence | Add a favourite and refresh the page. | Favourite should remain saved after refresh. | Favourite remained saved after refreshing the page. | Pass |
| TC11 | Contact form validation | Submit the contact form with invalid or empty details. | Validation message should be displayed. | Contact form displayed the validation message. | Pass |
| TC12 | Responsive design | Open the website on mobile and desktop screens. | Website should display properly on both screens. | Website displayed correctly on mobile and desktop screens. | Pass |

