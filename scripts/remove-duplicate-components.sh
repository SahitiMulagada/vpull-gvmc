#!/bin/bash

# Find all page.tsx files
find ./app -name "page.tsx" -type f | while read -r file; do
  # Remove Header and Footer imports
  sed -i '' '/import.*Header.*from/d' "$file"
  sed -i '' '/import.*Footer.*from/d' "$file"
  
  # Remove Header and Footer components from JSX
  sed -i '' '/<Header/d' "$file"
  sed -i '' '/<Footer/d' "$file"
  
  # Remove the outer flex container since it's in the layout
  sed -i '' 's/className="min-h-screen flex flex-col"/className=""/g' "$file"
done
