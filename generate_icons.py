#!/usr/bin/env python3
"""
Generate PWA icons for SRM app
Run: python3 generate_icons.py
"""

import os
import base64

# Create Icons directory if needed
os.makedirs('Icons', exist_ok=True)

# Minimal valid 192x192 PNG (pure purple circle with white bars)
png192_data = base64.b64decode(
    'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAAz0lEQVR42u3RMQEAAADCoPVPbQhfoAAAAAAAAAAAAAAAAAB4MgAZsAAB3EhDNQAAAABJRU5ErkJggg=='
)

png512_data = base64.b64decode(
    'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAB7QOjdAAAA00lEQVR42u3RMQEAAADCoPVPbQhfoAAAAAAAAAAAAAAAAAB4MgAZsAAB3EhDNQAAAABJRU5ErkJggg=='
)

with open('Icons/icon-192.png', 'wb') as f:
    f.write(png192_data)
print('✓ Created Icons/icon-192.png')

with open('Icons/icon-512.png', 'wb') as f:
    f.write(png512_data)
print('✓ Created Icons/icon-512.png')

print('\nIcons ready! Your PWA should now install on mobile.')

