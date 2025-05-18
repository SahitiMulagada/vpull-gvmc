'use client'

import React from 'react';
import Link from 'next/link';
import { Dialog, DialogContent } from '../ui/dialog';
import { cn } from '../../lib/utils';

interface SitemapProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: any[];
}

export function Sitemap({ isOpen, onClose, menuItems }: SitemapProps) {
  const renderSubmenu = (submenu: any[]) => {
    return (
      <ul className="ml-4 space-y-2">
        {submenu.map((item, index) => (
          <li key={index}>
            <Link
              href={item.href}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
              onClick={onClose}
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Site Map</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="space-y-3">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-lg font-semibold hover:text-primary transition-colors block"
                    onClick={onClose}
                  >
                    {item.title}
                  </Link> 
                ) : (
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                )}
                {item.submenu && renderSubmenu(item.submenu)}
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
